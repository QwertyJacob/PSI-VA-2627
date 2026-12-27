"""
MkDocs hook: per-chapter PDF wiring.

Every content page (except the homepage) gets a stable PDF filename, exposed to
the theme as `page.meta.pdf_file` so `overrides/main.html` can render the
"Scarica il PDF" button. After the build, the full list is written to
`site/pdf/manifest.json`, which `scripts/build_pdfs.mjs` consumes to actually
render the PDFs with headless Chromium. Keeping the filename logic here means
the button and the generated file can never disagree.

Naming: `1-probabilita/1.2-assiomi.md` -> `pdf/1-probabilita-1.2-assiomi.pdf`,
        `1-probabilita/index.md`       -> `pdf/1-probabilita.pdf`
"""
import json
import os

from mkdocs.structure.nav import Link

# Pages that never get a PDF (source paths relative to docs/).
EXCLUDED_SRC = {"index.md"}

# The whole course in one PDF: scripts/build_pdfs.mjs joins these chapters, in this order, and
# the last tab of the site opens the file. Each part takes the pages whose source path starts
# with one of the prefixes. Left out: the practical pages, which are read on the site (home,
# how the exam works, notebooks of the past years).
COURSE_PDF = "pdf/psi-corso-completo.pdf"
COURSE_SUBTITLE = "Dispense del corso, Corso di Laurea in Informatica, Università degli Studi dell'Insubria (Varese)"
COURSE_PARTS = [
    ("Dispense", ("0-senso.md", "settimana_")),
    ("Domande d'esame: primo round", ("domande-esame/index.md", "domande-esame/primo-round/")),
    ("Domande d'esame: secondo round", ("esercitazione/",)),
    ("Approfondimento facoltativo", ("probabilita-al-lavoro/",)),
]

_manifest = []


def on_nav(nav, config, files):
    nav.items.append(Link("Tutto il corso in PDF", COURSE_PDF))
    return nav


def _course() -> dict:
    chapters = [
        {"part": part, "src": page["src"], "title": page["title"]}
        for part, prefixes in COURSE_PARTS
        for page in sorted(_manifest, key=lambda p: p["src"])
        if page["src"].startswith(prefixes)
    ]
    return {"pdf": COURSE_PDF, "subtitle": COURSE_SUBTITLE, "chapters": chapters}


def _pdf_slug(src_uri: str) -> str:
    stem = src_uri[:-3] if src_uri.endswith(".md") else src_uri
    if stem.endswith("/index"):
        stem = stem[: -len("/index")]
    return stem.replace("/", "-")


def on_page_context(context, page, config, nav):
    src = page.file.src_uri
    if src in EXCLUDED_SRC or not src.endswith(".md"):
        return context
    pdf_file = f"pdf/{_pdf_slug(src)}.pdf"
    page.meta["pdf_file"] = pdf_file
    # Running-header title: the chapter's own nav label. The parent sections
    # ("Modulo I — ...") only group the tabs, so they stay out of the header.
    title = page.title
    _manifest.append(
        {
            "src": src,
            "url": page.url,
            "public_url": (config.get("site_url") or "") + page.url,
            "title": title,
            "pdf": pdf_file,
        }
    )
    return context


def on_post_build(config):
    out_dir = os.path.join(config["site_dir"], "pdf")
    os.makedirs(out_dir, exist_ok=True)
    with open(os.path.join(out_dir, "manifest.json"), "w", encoding="utf-8") as fh:
        json.dump(
            {
                "site_name": config["site_name"],
                "site_url": config.get("site_url") or "",
                "pages": _manifest,
                "course": _course(),
            },
            fh, ensure_ascii=False, indent=2,
        )
    _manifest.clear()
