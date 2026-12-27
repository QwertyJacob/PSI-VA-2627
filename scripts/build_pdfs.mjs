/**
 * Renders one PDF per chapter from the built site, using headless Chromium so
 * that MathJax formulas and Chart.js widgets come out exactly as on screen.
 *
 *   .venv/bin/mkdocs build --strict     # writes site/pdf/manifest.json (scripts/pdf_hook.py)
 *   node scripts/build_pdfs.mjs         # writes site/pdf/<chapter>.pdf
 *
 * Options:
 *   --site <dir>            built site directory            (default: site)
 *   --only <substring>      only chapters whose PDF path contains it (debugging)
 *   --week <n>              only the chapter of week n (5 -> settimana_05;
 *                           0 -> the introduction, 0-senso)
 *   --max-code-lines <n>    code blocks longer than this are replaced by a note
 *                           pointing at the online version (default: 30)
 *   --concurrency <n>       parallel browser tabs            (default: 3)
 *
 * For each chapter the page is loaded in a real browser (screen media, so the
 * widgets mount and take their print snapshots), then, once MathJax, fonts,
 * images and widget snapshots have settled, optional sections are reduced to
 * their heading, collapsed blocks are opened (the optional ones stay closed),
 * long code blocks are swapped for a placeholder, print media is switched on and
 * the page is exported as A4 with a running header and page numbers.
 *
 * When every chapter has been rendered (no --only, no --week), the chapters listed in the
 * manifest under "course" are also joined into a single PDF, the whole course, with cover,
 * index and continuous page numbers: see scripts/merge_course_pdf.py (Python with pypdf).
 */
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { promises as fs, createReadStream, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_CODE_LINES_DEFAULT = 30;

// ---------------------------------------------------------------- arguments
const args = process.argv.slice(2);
function opt(name, fallback) {
  const i = args.indexOf(name);
  return i >= 0 && i + 1 < args.length ? args[i + 1] : fallback;
}
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE_DIR = path.resolve(ROOT, opt('--site', 'site'));
const ONLY = opt('--only', null);
const WEEK = opt('--week', null);
const MAX_CODE_LINES = Number(opt('--max-code-lines', MAX_CODE_LINES_DEFAULT));
const CONCURRENCY = Number(opt('--concurrency', 3));

// ------------------------------------------------------- tiny static server
// Serves site/ exactly like GitHub Pages would (directory URLs -> index.html),
// so the pages fetch their own CSS/JS with the same relative paths as in prod.
const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.mjs': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif',
  '.webp': 'image/webp', '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf',
  '.ico': 'image/x-icon', '.pdf': 'application/pdf', '.xml': 'application/xml', '.txt': 'text/plain',
};
function startServer(rootDir) {
  const server = createServer(async (req, res) => {
    try {
      let urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      let filePath = path.join(rootDir, urlPath);
      if (!filePath.startsWith(rootDir)) { res.writeHead(403); return res.end(); }
      let stat = await fs.stat(filePath).catch(() => null);
      if (stat && stat.isDirectory()) {
        filePath = path.join(filePath, 'index.html');
        stat = await fs.stat(filePath).catch(() => null);
      }
      if (!stat) { res.writeHead(404); return res.end('not found'); }
      res.writeHead(200, {
        'Content-Type': MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream',
        'Content-Length': stat.size,
      });
      createReadStream(filePath).pipe(res);
    } catch (e) {
      res.writeHead(500); res.end(String(e));
    }
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port }));
  });
}

// ------------------------------------------------------- in-page preparation
// Runs inside the browser right before switching to print media.
function preparePageForPdf({ maxCodeLines, onlineUrl, siteUrl }) {
  // Links to other pages resolve to the local server that serves the build:
  // point them at the published site. Same-page anchors stay internal.
  if (siteUrl) {
    const local = `${location.origin}/`;
    document.querySelectorAll('a[href]').forEach((a) => {
      if (a.getAttribute('href').startsWith('#')) return;
      if (a.href.startsWith(local)) a.href = siteUrl + a.href.slice(local.length);
    });
  }

  function onlineNote(text) {
    const note = document.createElement('div');
    note.className = 'psi-print-omitted';
    const link = document.createElement('a');
    link.href = onlineUrl;
    link.textContent = 'versione online del capitolo';
    note.append(text, link, '.');
    return note;
  }

  // Fully optional sections (headings tagged `{: .psi-facoltativo }`) keep
  // their heading; everything up to the next heading of the same or higher
  // level is replaced by a pointer to the online version.
  let sectionsOmitted = 0;
  document.querySelectorAll('.md-typeset .psi-facoltativo').forEach((h) => {
    if (!h.isConnected || !/^H[1-6]$/.test(h.tagName)) return;
    const level = Number(h.tagName[1]);
    const isBoundary = (el) => /^H[1-6]$/.test(el.tagName) && Number(el.tagName[1]) <= level;
    let el = h.nextElementSibling;
    while (el && !isBoundary(el)) {
      const next = el.nextElementSibling;
      el.remove();
      el = next;
    }
    h.after(onlineNote('Sezione facoltativa, non richiesta all’esame: la trovi nella '));
    sectionsOmitted++;
  });
  // Links into the removed sections now point to the online page.
  document.querySelectorAll('.md-typeset a[href^="#"]').forEach((a) => {
    const id = decodeURIComponent(a.getAttribute('href').slice(1));
    if (id && !document.getElementById(id)) a.href = `${onlineUrl}#${id}`;
  });

  // Collapsed blocks (solutions, proofs, Manim sources) are unreachable on
  // paper, so open them all, except the optional ones ("Approfondimento
  // facoltativo", "Facoltativo, fuori dall’esame"): those stay closed, so the
  // PDF shows only their title. Material reopens every <details> when the page
  // switches to print media, so the optional ones are also tagged: a print
  // rule hides their content, and they are closed again after the switch.
  let optionalClosed = 0;
  document.querySelectorAll('details').forEach((d) => {
    const summary = d.querySelector(':scope > summary');
    const optional = !!summary && /facoltativ/i.test(summary.textContent);
    d.open = !optional;
    if (optional) {
      d.classList.add('psi-print-collapsed');
      optionalClosed++;
    }
  });
  const collapse = document.createElement('style');
  collapse.textContent =
    '@media print { details.psi-print-collapsed > :not(summary) { display: none !important; } }';
  document.head.append(collapse);

  // Replace code blocks longer than the threshold with a short note. Short
  // blocks (the didactic ones) stay in the PDF untouched.
  let omitted = 0;
  document.querySelectorAll('.md-typeset pre > code').forEach((code) => {
    const lines = code.textContent.replace(/\n$/, '').split('\n').length;
    if (lines <= maxCodeLines) return;
    const wrapper = code.closest('.highlight') || code.closest('pre');
    const runnable = !!code.closest('.psi-exec');
    wrapper.replaceWith(onlineNote(
      `Blocco di codice di ${lines} righe omesso dalla versione PDF: lo trovi` +
      (runnable ? ', e puoi eseguirlo direttamente nel browser, ' : ' ') + 'nella ',
    ));
    omitted++;
  });

  // Formulas MathJax did not render would print as raw TeX: count them so the
  // build log shows it.
  let unrenderedMath = 0;
  document.querySelectorAll('.arithmatex').forEach((el) => {
    if (el.textContent.trim() && !el.querySelector('mjx-container')) unrenderedMath++;
  });
  return { omitted, unrenderedMath, optionalClosed, sectionsOmitted };
}

// ------------------------------------------------------------ PDF rendering
function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
const HF_FONT = "'Linux Libertine O', 'Noto Serif', 'DejaVu Serif', 'Liberation Serif', Georgia, serif";
const HF_HEADER = `font-family: ${HF_FONT}; font-size: 8.5px; color: #555555; ` +
                  'box-sizing: border-box; width: 100%; padding: 0 15mm 3px 15mm; ' +
                  'border-bottom: 0.5pt solid #D6D6D6; display: flex; justify-content: space-between; ' +
                  'letter-spacing: 0.5px;';
const HF_FOOTER = `font-family: ${HF_FONT}; font-size: 8.5px; color: #666666; ` +
                  'box-sizing: border-box; width: 100%; padding: 3px 15mm 0 15mm; ' +
                  'display: flex; justify-content: space-between;';

function pdfOptions(left, right, footer) {
  return {
    format: 'A4',
    printBackground: true,
    margin: { top: '22mm', bottom: '20mm', left: '15mm', right: '15mm' },
    displayHeaderFooter: true,
    headerTemplate: `<div style="${HF_HEADER}"><span>${esc(left)}</span><span>${esc(right)}</span></div>`,
    footerTemplate: `<div style="${HF_FOOTER}"><span>${esc(footer)}</span>` +
                    `<span>Pagina <span class="pageNumber"></span> di <span class="totalPages"></span></span></div>`,
  };
}
const countPages = (buffer) => (buffer.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;

async function renderChapter(context, baseUrl, manifest, entry, courseDir) {
  const siteName = manifest.site_name;
  const page = await context.newPage();
  const problems = [];
  page.on('pageerror', (err) => {
    const msg = err.message || String(err);
    if (!msg.includes('api.github.com')) problems.push('JS: ' + msg.slice(0, 120));
  });
  try {
    await page.goto(baseUrl + entry.url, { waitUntil: 'load', timeout: 60000 });

    // MathJax: startup + the extra typeset pass mathjax-config.js triggers.
    await page.waitForFunction(() => window.MathJax && MathJax.startup && MathJax.startup.promise, null, { timeout: 45000 });
    await page.evaluate(() => MathJax.startup.promise);
    await page.evaluate(() => MathJax.typesetPromise());

    // Widgets: every one must have produced its print snapshot.
    await page.waitForFunction(() => {
      const widgets = Array.from(document.querySelectorAll('.psi-widget'));
      return widgets.every((w) => {
        const img = w.querySelector('.psi-print-snapshot');
        return img && img.src.startsWith('data:');
      });
    }, null, { timeout: 30000 });

    // Fonts and images.
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => document.querySelectorAll('img[loading="lazy"]').forEach((i) => { i.loading = 'eager'; }));
    await page.waitForFunction(() => Array.from(document.images).every((i) => i.complete), null, { timeout: 30000 });

    const stats = await page.evaluate(preparePageForPdf, {
      maxCodeLines: MAX_CODE_LINES, onlineUrl: entry.public_url, siteUrl: manifest.site_url,
    });
    if (stats.unrenderedMath) problems.push(`${stats.unrenderedMath} formule non renderizzate`);

    await page.emulateMedia({ media: 'print' });
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    await page.evaluate(() => {
      document.querySelectorAll('details.psi-print-collapsed').forEach((d) => { d.open = false; });
      return new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    });

    const outPath = path.join(SITE_DIR, entry.pdf);
    await fs.mkdir(path.dirname(outPath), { recursive: true });
    const options = pdfOptions(siteName, entry.title, entry.public_url);
    const buffer = await page.pdf({ ...options, path: outPath });
    // The same chapter for the whole-course PDF: no page numbers (they are added, continuous,
    // by merge_course_pdf.py) and the headings as bookmarks.
    if (courseDir) {
      await page.pdf({
        ...options, path: path.join(courseDir, path.basename(entry.pdf)), outline: true, tagged: true,
        footerTemplate: `<div style="${HF_FOOTER}"><span>${esc(entry.public_url)}</span></div>`,
      });
    }
    // Also mirror to docs/pdf so mkdocs serve can serve it during local preview
    const docsPath = path.join(ROOT, 'docs', entry.pdf);
    await fs.mkdir(path.dirname(docsPath), { recursive: true });
    await fs.writeFile(docsPath, buffer);
    const pdfPages = countPages(buffer);
    return { entry, ok: true, pdfPages, bytes: buffer.length, omitted: stats.omitted,
             optionalClosed: stats.optionalClosed, sectionsOmitted: stats.sectionsOmitted, problems };
  } catch (e) {
    problems.push(e.message.split('\n')[0].slice(0, 160));
    return { entry, ok: false, pdfPages: 0, bytes: 0, omitted: 0, optionalClosed: 0, sectionsOmitted: 0, problems };
  } finally {
    await page.close();
  }
}

// --------------------------------------------------------- the whole course
// Cover and index, with the first page of every chapter. The entries link to the chapters on
// the site; merge_course_pdf.py turns them into jumps inside the PDF.
function frontHtml(manifest, chapters, firstPage) {
  const date = new Date().toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Rome' });
  let part = null;
  const rows = chapters.map((c, i) => {
    const heading = c.part !== part ? `<h2>${esc(c.part)}</h2>` : '';
    part = c.part;
    return `${heading}<p class="v"><a href="${esc(c.public_url)}">${esc(c.title)}</a><span class="p"></span><span>${firstPage[i]}</span></p>`;
  }).join('');
  return `<!DOCTYPE html><html lang="it"><head><meta charset="utf-8"><style>
    body { font-family: "Libertinus Serif", ${HF_FONT}; font-size: 11pt; line-height: 1.45; color: #1a1a1a; margin: 0; font-variant-ligatures: none; }
    .cover { height: 245mm; display: flex; flex-direction: column; justify-content: center; break-after: page; }
    .cover h1 { font-size: 30pt; color: #006D5E; margin: 0 0 6mm; line-height: 1.15; }
    .cover p { margin: 0 0 2mm; font-size: 13pt; } .cover .d { margin-top: 14mm; font-size: 11pt; color: #555; }
    h1 { font-size: 18pt; color: #006D5E; margin: 0 0 4mm; } h2 { font-size: 12.5pt; margin: 6mm 0 1.5mm; break-after: avoid; }
    .v { display: flex; align-items: baseline; margin: 0 0 1.4mm; font-size: 10pt; break-inside: avoid; } .v a { color: inherit; text-decoration: none; max-width: 94%; }
    .p { flex: 1; border-bottom: 1px dotted #999; margin: 0 2mm; }
  </style></head><body>
  <div class="cover"><h1>${esc(manifest.site_name)}</h1><p>${esc(manifest.course.subtitle)}</p>
    <p class="d">Versione del ${date}<br><a href="${esc(manifest.site_url)}">${esc(manifest.site_url)}</a></p></div>
  <h1>Indice</h1>${rows}</body></html>`;
}

async function buildCourse(context, manifest, results, courseDir) {
  const course = manifest.course;
  const chapters = course.chapters.map((c) => {
    const r = results.find((x) => x.entry.src === c.src);
    return { ...c, public_url: r.entry.public_url, title: c.title, pdf: path.basename(r.entry.pdf), pages: r.pdfPages };
  });
  const page = await context.newPage();
  const front = path.join(courseDir, 'front.pdf');
  // The length of the index moves the chapters: render again until the numbers are right.
  for (let frontPages = 2, tries = 0; tries < 4; tries++) {
    let next = frontPages + 1;
    const firstPage = chapters.map((c) => { const n = next; next += c.pages; return n; });
    await page.setContent(frontHtml(manifest, chapters, firstPage));
    const buffer = await page.pdf({ path: front, format: 'A4', printBackground: true,
                                    margin: { top: '22mm', bottom: '20mm', left: '15mm', right: '15mm' } });
    if (countPages(buffer) === frontPages) break;
    frontPages = countPages(buffer);
  }
  await page.close();
  await fs.writeFile(path.join(courseDir, 'pieces.json'), JSON.stringify({
    out: [path.join(SITE_DIR, course.pdf), path.join(ROOT, 'docs', course.pdf)],
    title: manifest.site_name, front: 'front.pdf', chapters,
  }));
  const venv = [path.join(ROOT, '.venv/bin/python'), path.join(ROOT, '../.venv/bin/python')].find((p) => existsSync(p));
  const r = spawnSync(process.env.PYTHON || venv || 'python3', [path.join(ROOT, 'scripts/merge_course_pdf.py'), courseDir], { encoding: 'utf-8' });
  if (r.status !== 0) throw new Error(`corso intero: ${r.error || r.stderr}`);
  return r.stdout.trim();
}

// -------------------------------------------------------------------- main
(async () => {
  const manifestPath = path.join(SITE_DIR, 'pdf', 'manifest.json');
  const manifest = JSON.parse(await fs.readFile(manifestPath, 'utf-8').catch(() => {
    console.error(`Manifest non trovato: ${manifestPath}\nEsegui prima: .venv/bin/mkdocs build --strict`);
    process.exit(2);
  }));
  let entries = manifest.pages;
  if (ONLY) entries = entries.filter((e) => e.pdf.includes(ONLY));
  if (WEEK !== null) {
    const n = Number(WEEK);
    if (!Number.isInteger(n) || n < 0) { console.error(`--week vuole un numero intero: «${WEEK}»`); process.exit(2); }
    const folder = `settimana_${String(n).padStart(2, '0')}/`;
    entries = entries.filter((e) => e.src.startsWith(folder) || e.src.startsWith(`${n}-`));
  }
  if (entries.length === 0) { console.error('Nessun capitolo da renderizzare.'); process.exit(2); }

  const { server, port } = await startServer(SITE_DIR);
  const baseUrl = `http://127.0.0.1:${port}/`;
  const executablePath = process.env.CHROME_BIN || process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || '/usr/bin/google-chrome';
  const browser = await chromium.launch({ headless: true, executablePath });
  // 2x device pixels: the widget snapshots are bitmaps, this keeps them crisp.
  const context = await browser.newContext({ deviceScaleFactor: 2, colorScheme: 'light', viewport: { width: 1280, height: 900 } });

  console.log(`Rendering ${entries.length} capitoli in PDF (max ${MAX_CODE_LINES} righe per blocco di codice)…\n`);
  const results = [];
  const complete = !ONLY && WEEK === null && !!manifest.course;
  const courseDir = complete ? await fs.mkdtemp(path.join(os.tmpdir(), 'psi-corso-')) : null;
  const inCourse = new Set(complete ? manifest.course.chapters.map((c) => c.src) : []);
  const queue = entries.slice();
  const worker = async () => {
    while (queue.length) {
      const entry = queue.shift();
      const r = await renderChapter(context, baseUrl, manifest, entry, inCourse.has(entry.src) ? courseDir : null);
      results.push(r);
      const status = r.ok ? 'OK  ' : 'FAIL';
      const kb = (r.bytes / 1024).toFixed(0).padStart(5);
      console.log(`${status} ${r.entry.pdf.padEnd(58)} ${String(r.pdfPages).padStart(3)} pag. ${kb} KB  codice omesso: ${r.omitted}  facoltativi chiusi: ${r.optionalClosed}  sezioni omesse: ${r.sectionsOmitted}` +
                  (r.problems.length ? `\n     ! ${r.problems.join(' | ')}` : ''));
    }
  };
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, entries.length) }, worker));

  const failed = results.filter((r) => !r.ok);
  if (complete && !failed.length) {
    console.log(`\nOK   ${manifest.course.pdf}  ${await buildCourse(context, manifest, results, courseDir)}`);
  }
  if (courseDir) await fs.rm(courseDir, { recursive: true, force: true });

  await context.close();
  await browser.close();
  server.close();

  const totalPages = results.reduce((s, r) => s + r.pdfPages, 0);
  console.log(`\n${results.length - failed.length}/${results.length} PDF generati, ${totalPages} pagine in totale.`);
  if (failed.length) {
    console.log('FALLITI: ' + failed.map((r) => r.entry.pdf).join(', '));
    process.exit(1);
  }
})().catch((e) => { console.error(e.message); process.exit(1); });
