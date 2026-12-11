/*
 * Settimana 10, Lezione 1: le case di Pellegrini (Atto I), le tre serie del
 * campione i.i.d. (Atto II), la distanza K letta nei due versi e il valore
 * critico con s al posto di σ (Atto III), le due fabbriche Sony (esercizio 4).
 * Dati in dati.js, utilità in comuni.js.
 */
window.S10L1 = (function () {
  'use strict';
  var svg = PSI.svg, S = S10, C = S.C, label = S.label, line = S.line, it = S.it, D = S10D;

  function fade(tl, nodes, pos) { return tl.to(nodes, { opacity: 1, duration: .45 }, pos); }
  function hide(nodes) { gsap.set(nodes, { opacity: 0 }); }

  // Una campana normale: punti (x, y) da m − w a m + w, con scala verticale h.
  function bell(cx, sd, base, h, from, to) {
    var pts = [];
    for (var z = from; z <= to + 1e-9; z += .05) pts.push([cx + z * sd, base - h * S.npdf(z)]);
    return pts;
  }

  // ── L1-01 · lavagna del riepilogo: il 95% tra −1,96 e 1,96 ──
  PSI.scene('riepilogo-s9', function (el, tl) {
    var root = PSI.q(el).one('.scene-svg'), g = svg('g', {}, root);
    var cx = 180, sd = 45, base = 170, h = 300;
    S.area(g, [[cx - 1.96 * sd, base]].concat(bell(cx, sd, base, h, -1.96, 1.96), [[cx + 1.96 * sd, base]]), C.ok, .3);
    S.area(g, [[cx - 3.5 * sd, base]].concat(bell(cx, sd, base, h, -3.5, -1.96), [[cx - 1.96 * sd, base]]), C.red, .55);
    S.area(g, [[cx + 1.96 * sd, base]].concat(bell(cx, sd, base, h, 1.96, 3.5), [[cx + 3.5 * sd, base]]), C.red, .55);
    S.poly(g, bell(cx, sd, base, h, -3.5, 3.5), C.text, 3);
    line(g, 15, base, 345, base, C.axis, 2);
    label(g, cx, 132, '95%', 's10-label s10-ok', { 'font-weight': 800 });
    label(g, 52, 138, '2,5%', 's10-small s10-red');
    label(g, 308, 138, '2,5%', 's10-small s10-red');
    label(g, cx - 1.96 * sd, 202, '−1,96', 's10-tick');
    label(g, cx + 1.96 * sd, 202, '1,96', 's10-tick');
    hide(g);
    tl.to(g, { opacity: 1, duration: .6 }).addLabel('s0');
  });

  // ── L1-03 · le case americane (figura dell'Atto I) ──
  PSI.scene('pellegrini-grafico', function (el, tl) {
    var root = PSI.q(el).one('.scene-svg');
    var X = S.scale(1950, 2022, 110, 1150), Y = S.scale(80, 230, 440, 30);
    var mean = 116.4, s = 7.63;
    S.axes(root, { x: 90, y: 20, w: 1075, h: 420 },
      [1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020].map(function (v) { return [X(v), String(v)]; }),
      [90, 120, 150, 180, 210].map(function (v) { return [Y(v), String(v)]; }));
    var band = svg('g', {}, root);
    svg('rect', { x: 110, y: Y(mean + 3 * s), width: 1040, height: Y(mean - 3 * s) - Y(mean + 3 * s), fill: C.data, 'fill-opacity': .12 }, band);
    line(band, 110, Y(mean + 3 * s), 1150, Y(mean + 3 * s), C.data, 2, { 'stroke-dasharray': '8 6' });
    line(band, 110, Y(mean - 3 * s), 1150, Y(mean - 3 * s), C.data, 2, { 'stroke-dasharray': '8 6' });
    line(band, 110, Y(mean), 1150, Y(mean), C.data, 3);
    label(band, 1145, Y(mean) + 32, 'media 1975–2000: 116,4', 's10-label s10-data', { 'text-anchor': 'end' });
    label(band, 118, Y(mean + 3 * s) - 12, 'media ± 3 s, con s = 7,6', 's10-label s10-data', { 'text-anchor': 'start' });
    var blue = [], orange = [], grey = [];
    D.case.forEach(function (v, i) {
      var year = D.case0 + i;
      var c = svg('circle', { cx: X(year), cy: Y(v), r: 6.5 }, root);
      if (year >= 1975 && year <= 2000) { c.setAttribute('fill', C.data); blue.push(c); }
      else if (year >= 2001 && year <= 2006) { c.setAttribute('fill', C.model); orange.push(c); }
      else { c.setAttribute('fill', C.muted); c.setAttribute('fill-opacity', .55); grey.push(c); }
    });
    var lab = label(root, X(2006) - 20, Y(194.8) - 4, '2006: 194,8 · 10 s sopra la media', 's10-label s10-red', { 'text-anchor': 'end', 'font-weight': 800 });
    var arr = line(root, X(2006), Y(mean), X(2006), Y(194.8) + 9, C.red, 3, { 'stroke-dasharray': '6 5' });
    hide([band, lab, arr].concat(blue, orange, grey));
    tl.to(blue, { opacity: 1, duration: .25, stagger: .04 }).addLabel('s0');
    fade(tl, band); tl.addLabel('s1');
    tl.to(orange, { opacity: 1, duration: .2, stagger: .35 }); tl.addLabel('s2');
    fade(tl, [lab, arr]);
    tl.to(grey, { opacity: 1, duration: .2, stagger: .02 }, '+=.3'); tl.addLabel('s3');
  });

  // Un pannello con una delle tre serie: v normalizzati tra 0 e 1.
  function panel(root, x, y, w, h, serie, color, width, ticks) {
    var g = svg('g', {}, root);
    line(g, x, y + h, x + w, y + h, C.axis, 2);
    line(g, x, y, x, y + h, C.axis, 2);
    if (serie.zero != null) line(g, x, y + h - serie.zero * h, x + w, y + h - serie.zero * h, C.axis, 1.5, { 'stroke-dasharray': '5 5' });
    var n = serie.v.length;
    S.poly(g, serie.v.map(function (v, i) { return [x + i * w / (n - 1), y + h - v * h]; }), color, width);
    if (ticks) {
      label(g, x - 8, y + 16, serie.max, 's10-tick', { 'text-anchor': 'end' });
      label(g, x - 8, y + h, serie.min, 's10-tick', { 'text-anchor': 'end' });
      label(g, x + w / 2, y + h + 28, serie.anni, 's10-tick');
    }
    return g;
  }
  var COL = [C.data, C.ok, C.model];

  // ── L1-06 · le tre serie piccole nel sondaggio s10-1 (figura statica) ──
  (function () {
    var root = document.querySelector('#sondaggio-1 .s10-tre');
    if (!root) return;
    var titles = ['S&P 500', 'S&P 500, var. %', 'notti in Italia'];
    D.serie.forEach(function (s, k) {
      var x = k * 295;
      svg('circle', { cx: x + 16, cy: 18, r: 16, fill: '#ffffff1a', stroke: C.muted, 'stroke-width': 1.5 }, root);
      label(root, x + 16, 26, String(k + 1), 's10-small s10-strong', { 'font-weight': 800 });
      label(root, x + 42, 26, titles[k], 's10-small', { 'text-anchor': 'start' });
      panel(root, x + 4, 46, 262, 112, s, COL[k], 2.2, false);
    });
  })();

  // ── L1-09 · le tre serie, con i motivi ──
  PSI.scene('tre-serie-rivela', function (el, tl) {
    var root = PSI.q(el).one('.scene-svg');
    var titles = ['1 · valore S&P 500', '2 · variazione % S&P 500', '3 · notti in Italia'];
    var why = [['correlazione 0,97', 'tra mesi vicini'], ['correlazione 0,11:', 'quasi nessuna memoria'], ['agosto ≠ febbraio', '']];
    var verdict = [['non è un campione', 's10-red'], ['è un campione', 's10-ok'], ['non è un campione', 's10-red']];
    var boxes = [], notes = [], groups = [];
    D.serie.forEach(function (s, k) {
      var x = k * 410, g = svg('g', {}, root);
      var box = svg('rect', { x: x + 2, y: 2, width: 356, height: 466, rx: 14, fill: '#38ef7d10', stroke: C.ok, 'stroke-width': 3, opacity: 0 }, root);
      label(g, x + 180, 34, titles[k], 's10-label', { 'font-weight': 700 });
      panel(g, x + 52, 56, 296, 236, s, COL[k], 2.6, true);
      var t = svg('g', {}, root);
      label(t, x + 180, 372, why[k][0], 's10-label');
      if (why[k][1]) label(t, x + 180, 404, why[k][1], 's10-label');
      label(t, x + 180, why[k][1] ? 446 : 414, verdict[k][0], 's10-label ' + verdict[k][1], { 'font-weight': 800 });
      boxes.push(box); notes.push(t); groups.push(g);
    });
    hide(notes);
    tl.to(groups, { opacity: 1, duration: .4 }).addLabel('s0');
    fade(tl, notes[0]); tl.addLabel('s1');
    fade(tl, notes[2]); tl.addLabel('s2');
    fade(tl, [notes[1], boxes[1]]);
    tl.to([groups[0], groups[2], notes[0], notes[2]], { opacity: .45, duration: .4 }, '<'); tl.addLabel('s3');
  });

  // La campana di X̄ₙ con la zona centrale del 95% (scene generalizziamo e inversione).
  function zone(root, cx, sd, base, h) {
    var a = S.area(root, [[cx - 1.96 * sd, base]].concat(bell(cx, sd, base, h, -1.96, 1.96), [[cx + 1.96 * sd, base]]), C.data, .25);
    return a;
  }

  // ── L1-17 · generalizziamo: la distanza K attorno a μ ──
  PSI.scene('generalizziamo', function (el, tl) {
    var q = PSI.q(el), root = q.one('.scene-svg');
    var cx = 380, sd = 100, base = 330, h = 650;
    var z = zone(root, cx, sd, base, h);
    var curve = S.poly(root, bell(cx, sd, base, h, -3.5, 3.5), C.data, 4);
    line(root, 20, base, 740, base, C.axis, 2);
    line(root, cx, 52, cx, base + 10, C.text, 2, { 'stroke-dasharray': '6 5' });
    label(root, cx, 40, 'μ (fisso, ignoto)', 's10-label', { 'font-weight': 700 });
    label(root, 610, 120, 'distribuzione di X̄ₙ', 's10-label s10-data');
    var marks = svg('g', {}, root);
    [-1, 1].forEach(function (sgn) {
      line(marks, cx + sgn * 1.96 * sd, base, cx + sgn * 1.96 * sd, base + 12, C.text, 2);
    });
    label(marks, cx - 1.96 * sd, base + 40, 'μ − K', 's10-label');
    label(marks, cx + 1.96 * sd, base + 40, 'μ + K', 's10-label');
    label(marks, cx - 70, 280, '1 − α', 's10-label', { 'font-weight': 800 });
    label(marks, cx - 2.5 * sd, 300, 'α/2', 's10-small');
    label(marks, cx + 2.5 * sd, 300, 'α/2', 's10-small');
    var kb = svg('g', {}, root);
    line(kb, cx, base + 64, cx + 1.96 * sd, base + 64, C.model, 3);
    line(kb, cx, base + 56, cx, base + 72, C.model, 3);
    line(kb, cx + 1.96 * sd, base + 56, cx + 1.96 * sd, base + 72, C.model, 3);
    label(kb, cx + .98 * sd, base + 94, 'K', 's10-label s10-model', { 'font-weight': 800 });
    var side = ['.gz-s1', '.gz-s2', '.gz-s3'].map(function (s) { return q.one(s); });
    hide([z, marks, kb]);
    PSI.draw(tl, curve, 1400, { duration: 1 }); tl.addLabel('s0');
    fade(tl, [z, marks, side[0]]); tl.addLabel('s1');
    fade(tl, side[1]); tl.addLabel('s2');
    fade(tl, [kb, side[2]]); tl.addLabel('s3');
  });

  // ── L1-18 · l'inversione: cinque campioni, cinque intervalli ──
  PSI.scene('inversione', function (el, tl) {
    var q = PSI.q(el), root = q.one('.scene-svg');
    var cx = 380, sd = 90, base = 185, h = 330, K = 1.96 * sd;
    zone(root, cx, sd, base, h);
    S.poly(root, bell(cx, sd, base, h, -4, 4), C.data, 3.5);
    line(root, 20, base, 740, base, C.axis, 2);
    line(root, cx, 44, cx, 450, C.text, 2, { 'stroke-dasharray': '6 5' });
    label(root, cx, 32, 'μ', 's10-label', { 'font-weight': 800 });
    label(root, cx - K, base + 30, 'μ − K', 's10-small');
    label(root, cx + K, base + 30, 'μ + K', 's10-small');
    label(root, 640, 90, '95%', 's10-label s10-data', { 'font-weight': 800 });
    var centers = [-.408, .255, .714, -.765, 1.097], rows = [];
    centers.forEach(function (u, i) {
      var y = 250 + i * 45, c = cx + u * K, col = i === 4 ? C.red : C.data, g = svg('g', {}, root);
      label(g, 18, y + 9, String(i + 1), 's10-small', { 'text-anchor': 'start' });
      var seg = line(g, c - K, y, c + K, y, col, 5, { 'stroke-linecap': 'round' });
      line(g, c - K, y - 10, c - K, y + 10, col, 3);
      line(g, c + K, y - 10, c + K, y + 10, col, 3);
      svg('circle', { cx: c, cy: y, r: 7, fill: col }, g);
      if (i === 4) label(g, c, y + 34, 'x̄ troppo lontana: μ resta fuori', 's10-small s10-red');
      rows.push(g);
    });
    var side = ['.iv-s1', '.iv-s2', '.iv-s3'].map(function (s) { return q.one(s); });
    hide(rows);
    tl.to({}, { duration: .3 }).addLabel('s0');
    fade(tl, [rows[0], side[0]]); tl.addLabel('s1');
    for (var i = 1; i < 5; i++) { fade(tl, rows[i]); tl.addLabel('s' + (i + 1)); }
    fade(tl, side[1]); tl.addLabel('s6');
    fade(tl, side[2]); tl.addLabel('s7');
  });

  // ── L1-22 · il valore critico giusto, più grande di 1,96 ──
  // Lunghezze: quantili 0,975 della t con 3, 9, 33, 99 gradi di libertà.
  PSI.scene('piu-largo', function (el, tl) {
    var q = PSI.q(el), root = q.one('.scene-svg');
    var x0 = 150, u = 230, rowsN = [['n = 4', 3.182], ['n = 10', 2.262], ['n = 34', 2.035], ['n = 100', 1.984]];
    var bars = [], frame = svg('g', {}, root);
    rowsN.forEach(function (r, i) {
      var y = 40 + i * 52;
      label(frame, 0, y + 27, r[0], 's10-label', { 'text-anchor': 'start' });
      var g = svg('rect', { x: x0, y: y, width: 1.96 * u, height: 36, rx: 5, fill: C.axis, 'fill-opacity': .6 }, root);
      var o = svg('rect', { x: x0 + 1.96 * u, y: y, width: Math.max((r[1] - 1.96) * u, 3), height: 36, rx: 5, fill: C.model }, root);
      bars.push([g, o]);
    });
    line(frame, x0 + 1.96 * u, 26, x0 + 1.96 * u, 242, C.text, 2.5, { 'stroke-dasharray': '7 5' });
    label(frame, x0 + 1.96 * u, 18, '1,96', 's10-small s10-strong', { 'font-weight': 700 });
    var lines = ['.pl-l1', '.pl-l2', '.pl-l3'].map(function (s) { return q.one(s); });
    var side = q.one('.pl-side'), end = q.one('.pl-end');
    var grey = bars.map(function (b) { return b[0]; }), excess = bars.map(function (b) { return b[1]; });
    gsap.set(grey, { scaleX: 0, svgOrigin: x0 + ' 0' });
    gsap.set(excess, { scaleX: 0, svgOrigin: (x0 + 1.96 * u) + ' 0' });
    hide(lines.concat([side, end, frame]));
    tl.to({}, { duration: .2 }).addLabel('s0');
    tl.to(lines, { opacity: 1, duration: .4, stagger: .35 }); tl.addLabel('s1');
    fade(tl, frame);
    tl.to(grey, { scaleX: 1, duration: .6 });
    tl.to(excess, { scaleX: 1, duration: .7, stagger: .15 });
    fade(tl, side); tl.addLabel('s2');
    fade(tl, end); tl.addLabel('s3');
  });

  // ── L1-24 · Sony: i due istogrammi, i due modelli, la fascia del voto A ──
  PSI.scene('sony-forma', function (el, tl) {
    var q = PSI.q(el), root = q.one('.scene-svg'), base = 330, u = 255 / 270;
    var A = [], models = [], bars = [], quota = [];
    [[300, 'Tokyo', D.sony.tokyo, '2 su 3'], [890, 'San Diego', D.sony.sanDiego, '1 su 3']].forEach(function (f, i) {
      var X = S.scale(-7.5, 7.5, f[0] - 270, f[0] + 270), a = svg('g', {}, root), m = svg('g', {}, root);
      A.push(a); models.push(m);
      svg('rect', { x: X(-5 / 3), y: 50, width: X(5 / 3) - X(-5 / 3), height: base - 50, fill: C.ok, 'fill-opacity': .22 }, a);
      f[2].n.forEach(function (n, k) {
        bars.push(svg('rect', { x: X(k - 5) + 1.5, y: base - n * u, width: X(1) - X(0) - 3, height: n * u, fill: C.data, 'fill-opacity': .6 }, root));
      });
      f[2].fuori.forEach(function (v) { bars.push(svg('circle', { cx: X(v), cy: base - 9, r: 7, fill: C.red }, root)); });
      line(root, X(-7.5), base, X(7.5), base, C.axis, 2);
      [-5, 0, 5].forEach(function (v) {
        line(root, X(v), base, X(v), base + 7, C.axis, 2);
        label(root, X(v), base + 32, String(v).replace('-', '−'), 's10-tick');
      });
      label(root, f[0], 30, f[1], 's10-label', { 'font-weight': 800 });
      label(root, X(6.2), base - 28, f[2].fuori.length + ' fuori', 's10-small s10-red', { 'font-weight': 700 });
      // Il modello, alla stessa scala: 1000 televisori in classi larghe 1.
      var pts = [];
      if (i) pts = [[X(-7.5), base], [X(-5), base], [X(-5), base - 100 * u], [X(5), base - 100 * u], [X(5), base], [X(7.5), base]];
      else for (var x = -7.5; x <= 7.5; x += .1) pts.push([X(x), base - 1000 * S.ndens(x, 0, 5 / 3) * u]);
      S.poly(m, pts, C.model, 4);
      label(m, f[0], base + 64, i ? 'uniforme tra −5 e 5' : 'normale, μ = 0, σ = 5/3', 's10-label s10-model', { 'font-weight': 800 });
      var t = label(root, f[0], 82, 'A: ' + f[3], 's10-label s10-ok halo', { 'font-weight': 800 });
      quota.push(t);
    });
    var ask = q.one('.sf-q'), end = q.one('.sf-end');
    gsap.set(bars, { opacity: 0 });
    hide(A.concat(models, quota, [ask, end]));
    tl.to(bars, { opacity: 1, duration: .3, stagger: .02 }).addLabel('s0');
    fade(tl, models); tl.addLabel('s1');
    fade(tl, ask); tl.addLabel('s2');
    fade(tl, A.concat(quota, [end])); tl.addLabel('s3');
  });

  return {};
})();
