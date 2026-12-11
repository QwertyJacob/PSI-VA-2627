/*
 * Settimana 10, Lezione 2: i due mazzi e lo schema del bootstrap (Atti IV e V),
 * l'istogramma delle repliche con i percentili, e i due widget della dispensa
 * ricopiati con caratteri più grandi: i campioni bootstrap delle dodici latenze
 * e i cento intervalli (Atto VI). Dati in dati.js, utilità in comuni.js.
 */
window.S10L2 = (function () {
  'use strict';
  var svg = PSI.svg, S = S10, C = S.C, label = S.label, line = S.line, it = S.it, D = S10D;

  function fade(tl, nodes, pos) { return tl.to(nodes, { opacity: 1, duration: .45 }, pos); }
  function hide(nodes) { gsap.set(nodes, { opacity: 0 }); }
  function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); }

  // ── L2-01 · lavagna del riepilogo: la stima, il suo intervallo, e p ignoto ──
  PSI.scene('riepilogo-l1', function (el, tl) {
    var root = PSI.q(el).one('.scene-svg'), g = svg('g', {}, root);
    var X = S.scale(.5, 1, 20, 340);
    line(g, 12, 170, 348, 170, C.axis, 2);
    [.5, .6, .7, .8, .9, 1].forEach(function (v) {
      line(g, X(v), 170, X(v), 177, C.axis, 2);
      label(g, X(v), 202, it(v, 1), 's10-tick');
    });
    line(g, X(.615), 110, X(.915), 110, C.data, 5, { 'stroke-linecap': 'round' });
    line(g, X(.615), 98, X(.615), 122, C.data, 3);
    line(g, X(.915), 98, X(.915), 122, C.data, 3);
    svg('circle', { cx: X(.765), cy: 110, r: 8, fill: C.data }, g);
    label(g, X(.765), 80, '0,765', 's10-label s10-data', { 'font-weight': 800 });
    label(g, X(.765), 148, 'p = ?', 's10-label s10-model', { 'font-weight': 800 });
    hide(g);
    tl.to(g, { opacity: 1, duration: .6 }).addLabel('s0');
  });

  // ── L2-03 · i due mazzi: la popolazione coperta e il campione scoperto ──
  PSI.scene('efron-idea', function (el, tl) {
    var q = PSI.q(el), root = q.one('.scene-svg'), end = q.one('.dm-end');
    var W = 84, H = 92, G = 14, Y0 = 56;
    function deck(x0, color, faces) {
      return D.latenze.map(function (v, i) {
        var x = x0 + (i % 4) * (W + G), y = Y0 + Math.floor(i / 4) * (H + G), g = svg('g', {}, root);
        svg('rect', { x: x, y: y, width: W, height: H, rx: 12, fill: color, 'fill-opacity': .22, stroke: color, 'stroke-width': 2.5 }, g);
        label(g, x + W / 2, y + H / 2 + 11, faces ? String(v) : '?', 's10-big' + (faces ? ' s10-strong' : ' s10-third'));
        g.mid = x + W / 2;
        return g;
      });
    }
    var left = deck(70, C.third, false), right = deck(732, C.data, true);
    label(root, 259, 34, 'la popolazione F', 's10-label s10-third', { 'font-weight': 800 });
    var can = label(root, 259, 412, 'tanti campioni: vedo quanto balla la stima', 's10-label');
    var cannot = label(root, 259, 412, 'ma F non la conosciamo', 's10-label s10-red', { 'font-weight': 800 });
    var head = label(root, 921, 34, 'il campione', 's10-label s10-data', { 'font-weight': 800 });
    var foot = label(root, 921, 412, 'dodici latenze, in ms', 's10-label');
    var arrow = svg('g', {}, root);
    line(arrow, 690, 207, 506, 207, C.ok, 5);
    svg('path', { d: 'M 488 207 L 512 194 L 512 220 Z', fill: C.ok }, arrow);
    label(arrow, 592, 150, 'prende', 's10-label s10-ok', { 'font-weight': 800 });
    label(arrow, 592, 182, 'il posto di F', 's10-label s10-ok', { 'font-weight': 800 });
    hide(left.concat([can, cannot, head, foot, arrow, end]));
    right.forEach(function (g) { gsap.set(g, { scaleX: 0, svgOrigin: g.mid + ' 0' }); });
    tl.to(left, { opacity: 1, duration: .3, stagger: .03 });
    fade(tl, can); tl.addLabel('s0');
    tl.to(can, { opacity: 0, duration: .25 });
    fade(tl, cannot);
    tl.to(left, { opacity: .4, duration: .4 }, '<'); tl.addLabel('s1');
    fade(tl, [head, foot]);
    tl.to(right, { scaleX: 1, duration: .35, stagger: .06 }, '<'); tl.addLabel('s2');
    fade(tl, arrow);
    fade(tl, end); tl.addLabel('s3');
  });

  // ── L2-07 · i due mondi (schema della dispensa, stessi colori) ──
  PSI.scene('schema-bootstrap', function (el, tl) {
    var root = PSI.q(el).one('.scene-svg');
    var defs = svg('defs', {}, root);
    [['s10-arr', C.muted], ['s10-arr-ok', C.ok]].forEach(function (m) {
      var mk = svg('marker', { id: m[0], markerWidth: 12, markerHeight: 12, refX: 10, refY: 6, orient: 'auto', markerUnits: 'userSpaceOnUse' }, defs);
      svg('path', { d: 'M0,0 L12,6 L0,12 z', fill: m[1] }, mk);
    });
    function box(g, x, y, w, h, color, a, b) {
      svg('rect', { x: x, y: y, width: w, height: h, rx: 12, fill: color, 'fill-opacity': .2, stroke: color, 'stroke-width': 2.5 }, g);
      label(g, x + w / 2, y + (b ? h / 2 - 5 : h / 2 + 9), a, 's10-label', { 'font-weight': 700 });
      if (b) label(g, x + w / 2, y + h / 2 + 27, b, 's10-small');
    }
    function arrow(g, x1, y1, x2, y2) { line(g, x1, y1, x2, y2, C.muted, 2.5, { 'marker-end': 'url(#s10-arr)' }); }
    var top = svg('g', {}, root), pop = svg('g', {}, root), boots = svg('g', {}, root), reps = svg('g', {}, root);
    // Il mondo vero.
    label(top, 4, 26, 'il mondo vero: un solo campione', 's10-label', { 'text-anchor': 'start', 'font-weight': 800 });
    box(top, 2, 44, 270, 88, C.third, 'popolazione F', 'sconosciuta');
    box(top, 450, 44, 280, 88, C.data, 'il campione', 'x₁, …, xₙ');
    box(top, 908, 44, 270, 88, C.ok, 'la stima', 'per esempio s²');
    arrow(top, 272, 88, 448, 88); arrow(top, 730, 88, 906, 88);
    label(top, 360, 76, 'n estrazioni', 's10-small');
    label(top, 818, 76, 'calcolo', 's10-small');
    // Il mondo del bootstrap.
    label(pop, 4, 224, 'il mondo del bootstrap', 's10-label', { 'text-anchor': 'start', 'font-weight': 800 });
    box(pop, 2, 298, 270, 88, C.data, 'il campione', 'ogni xᵢ con prob. 1/n');
    svg('path', { d: 'M 590 134 C 590 205, 330 170, 222 290', fill: 'none', stroke: C.ok, 'stroke-width': 3.5, 'stroke-dasharray': '10 7', 'marker-end': 'url(#s10-arr-ok)' }, pop);
    label(pop, 606, 178, 'prende il posto di F', 's10-label s10-ok', { 'text-anchor': 'start', 'font-weight': 800 });
    var ys = [236, 314, 410], names = ['1', '2', 'B'];
    ys.forEach(function (y, i) {
      box(boots, 450, y, 280, 56, C.model, 'campione bootstrap ' + names[i]);
      arrow(boots, 272, 342, 448, y + 28);
      box(reps, 908, y, 270, 56, C.ok, 'replica ' + names[i]);
      arrow(reps, 730, y + 28, 906, y + 28);
    });
    label(boots, 590, 398, '⋯', 's10-label');
    label(reps, 1043, 398, '⋯', 's10-label');
    label(boots, 590, 498, 'n estrazioni con reinserimento', 's10-small s10-model');
    label(reps, 1176, 498, 'quanto ballano = errore standard', 's10-small s10-ok', { 'text-anchor': 'end' });
    hide([top, pop, boots, reps]);
    fade(tl, top); tl.addLabel('s0');
    fade(tl, pop); tl.addLabel('s1');
    fade(tl, boots); tl.addLabel('s2');
    fade(tl, reps); tl.addLabel('s3');
  });

  // ── L2-12 · le 10 000 repliche della media e i due intervalli ──
  // Percentili e intervalli: gli stessi numeri stampati dallo script del laboratorio.
  PSI.scene('percentili', function (el, tl) {
    var q = PSI.q(el), root = q.one('.scene-svg'), M = D.medieBoot;
    var X = S.scale(40, 94, 24, 740), base = 290, top = 34;
    var max = Math.max.apply(null, M.n), a = 47, b = 74.75, mean = 700 / 12;
    var bars = M.n.map(function (n, i) {
      var v = M.da + i * M.w, h = n / max * (base - top);
      return svg('rect', { x: X(v) + 1, y: base - h, width: X(v + M.w) - X(v) - 2, height: h, fill: C.ok, 'fill-opacity': .55 }, root);
    });
    line(root, 12, base, 750, base, C.axis, 2);
    [40, 50, 60, 70, 80, 90].forEach(function (t) {
      line(root, X(t), base, X(t), base + 7, C.axis, 2);
      label(root, X(t), base + 32, t === 90 ? '90 ms' : String(t), 's10-tick');
    });
    line(root, X(mean), base, X(mean), 10, C.model, 4);
    label(root, X(mean) + 12, 24, 'media 58,3', 's10-small s10-model', { 'text-anchor': 'start', 'font-weight': 700 });
    // Errore standard: una deviazione standard delle repliche per parte.
    var se = svg('g', {}, root);
    line(se, X(mean - 7.5), 190, X(mean + 7.5), 190, C.text, 4);
    [-7.5, 7.5].forEach(function (d) { line(se, X(mean + d), 178, X(mean + d), 202, C.text, 4); });
    label(se, X(mean + 7.5) + 14, 140, '± 7,5 ms', 's10-label halo', { 'text-anchor': 'start', 'font-weight': 800 });
    // Un intervallo sotto l'asse, con gli estremi e il nome a destra.
    function interval(y, lo, hi, color, name, cls) {
      var g = svg('g', {}, root);
      line(g, X(lo), y, X(hi), y, color, 6, { 'stroke-linecap': 'round' });
      line(g, X(lo), y - 12, X(lo), y + 12, color, 3.5);
      line(g, X(hi), y - 12, X(hi), y + 12, color, 3.5);
      svg('circle', { cx: X(mean), cy: y, r: 8, fill: C.model }, g);
      label(g, X(75) + 20, y + 9, name, 's10-label ' + cls, { 'text-anchor': 'start', 'font-weight': 700 });
      return g;
    }
    var cuts = svg('g', {}, root);
    [a, b].forEach(function (v) { line(cuts, X(v), 70, X(v), 372, C.data, 3, { 'stroke-dasharray': '8 6' }); });
    label(cuts, X(a) - 10, 92, '2,5%', 's10-small s10-data', { 'text-anchor': 'end', 'font-weight': 700 });
    label(cuts, X(b) + 10, 92, '2,5%', 's10-small s10-data', { 'text-anchor': 'start', 'font-weight': 700 });
    var boot = interval(372, a, b, C.data, 'percentili', 's10-data');
    var formula = interval(430, 43.0, 73.7, C.muted, 'con la formula', '');
    var tails = bars.filter(function (r, i) { return M.da + i * M.w + M.w <= a || M.da + i * M.w >= b; });
    var side = ['.pc-1', '.pc-2', '.pc-3', '.pc-4'].map(function (s) { return q.one(s); });
    gsap.set(bars, { scaleY: 0, svgOrigin: '0 ' + base });
    hide([se, cuts, boot, formula]);
    tl.to(bars, { scaleY: 1, duration: .5, stagger: .02 }).addLabel('s0');
    fade(tl, [se, side[0]]); tl.addLabel('s1');
    tl.to(se, { opacity: 0, duration: .25 });
    fade(tl, [cuts, boot, side[1]]);
    tl.to(tails, { attr: { fill: C.red, 'fill-opacity': .85 }, duration: .3 }, '<'); tl.addLabel('s2');
    fade(tl, [formula, side[2]]); tl.addLabel('s3');
    fade(tl, side[3]); tl.addLabel('s4');
  });

  // ── L2-08 · widget: i campioni bootstrap delle dodici latenze ──
  function bootstrapWidget(print) {
    var box = document.getElementById('bt-box');
    if (!box) return;
    var DATI = D.latenze, n = DATI.length, r = PSI.random(1979), rep = [], ultimo = null;
    var sel = box.querySelector('select'), chips = box.querySelector('.bt-chips');
    var root = box.querySelector('svg'), out = box.querySelector('.wc-out');
    var ASSE = { media: { lo: 36, hi: 100, w: 2, t: 10, t0: 40 }, mediana: { lo: 38, hi: 74, w: 1, t: 5, t0: 40 } };

    function stat(v) {
      if (sel.value === 'media') return v.reduce(function (a, b) { return a + b; }, 0) / v.length;
      var w = v.slice().sort(function (a, b) { return a - b; });
      return (w[n / 2 - 1] + w[n / 2]) / 2;
    }
    function estrai() {
      var c = new Array(n).fill(0), v = [];
      for (var i = 0; i < n; i++) { var k = Math.floor(r() * n); c[k]++; v.push(DATI[k]); }
      rep.push(stat(v)); ultimo = c;
    }
    function quantile(w, q) {
      var h = (w.length - 1) * q, lo = Math.floor(h), hi = Math.ceil(h);
      return w[lo] + (h - lo) * (w[hi] - w[lo]);
    }
    function render() {
      chips.innerHTML = '';
      DATI.forEach(function (x, i) {
        var d = document.createElement('span'), k = ultimo ? ultimo[i] : null;
        d.className = 'bt-chip' + (k === null ? '' : k ? ' on' : ' off');
        d.textContent = x;
        if (k > 1) { var s = document.createElement('i'); s.textContent = '×' + k; d.appendChild(s); }
        chips.appendChild(d);
      });
      clear(root);
      var A = ASSE[sel.value], X = S.scale(A.lo, A.hi, 30, 1070), base = 262, top = 34;
      var nb = Math.round((A.hi - A.lo) / A.w), bins = new Array(nb).fill(0);
      rep.forEach(function (v) { var k = Math.floor((v - A.lo) / A.w); if (k >= 0 && k < nb) bins[k]++; });
      // Finché le repliche sono poche, ogni replica è un gradino di altezza fissa.
      var max = Math.max.apply(null, bins.concat([6]));
      bins.forEach(function (c, k) {
        if (!c) return;
        var h = c / max * (base - top);
        svg('rect', { x: X(A.lo + k * A.w) + 1, y: base - h, width: X(A.lo + A.w) - X(A.lo) - 2, height: h, fill: C.ok, 'fill-opacity': .6 }, root);
      });
      line(root, 20, base, 1080, base, C.axis, 2);
      for (var t = A.t0; t <= A.hi; t += A.t) {
        line(root, X(t), base, X(t), base + 7, C.axis, 2);
        label(root, X(t), base + 32, String(t), 's10-tick');
      }
      label(root, 550, base + 62, (sel.value === 'media' ? 'media' : 'mediana') + ' del campione bootstrap (ms)', 's10-small');
      var oss = stat(DATI);
      line(root, X(oss), base, X(oss), 4, C.model, 4);
      label(root, X(oss) + 10, 22, 'campione vero: ' + it(oss, 1), 's10-small s10-model halo', { 'text-anchor': 'start', 'font-weight': 700 });
      var txt = 'Repliche: <b>' + S.migliaia(rep.length) + '</b>';
      if (!rep.length) txt = 'Dodici valori, ciascuno con probabilità 1/12: ne estraggo 12, rimettendoli ogni volta';
      else if (rep.length < 100) {
        txt += ' · ultima replica: <b class="ok">' + it(rep[rep.length - 1], 1) + ' ms</b> · rimasti fuori: <b>' +
          ultimo.filter(function (c) { return !c; }).length + ' su 12</b>';
      } else {
        var w = rep.slice().sort(function (a, b) { return a - b; });
        var m = w.reduce(function (a, b) { return a + b; }, 0) / w.length;
        var v = w.reduce(function (a, b) { return a + (b - m) * (b - m); }, 0) / (w.length - 1);
        var p = [quantile(w, .025), quantile(w, .975)];
        p.forEach(function (q) { line(root, X(q), base, X(q), top + 22, C.data, 3, { 'stroke-dasharray': '8 6' }); });
        txt += ' · errore standard bootstrap: <b class="ok">' + it(Math.sqrt(v), 1) + ' ms</b> · percentili 2,5% e 97,5%: <b class="vera">' +
          it(p[0], 1) + '</b> e <b class="vera">' + it(p[1], 1) + '</b>';
      }
      out.innerHTML = txt;
    }
    function azzera() { rep = []; ultimo = null; r = PSI.random(1979); render(); }
    box.querySelectorAll('[data-add]').forEach(function (btn) {
      btn.addEventListener('click', function () { for (var i = 0; i < +btn.dataset.add; i++) estrai(); render(); this.blur(); });
    });
    box.querySelector('[data-zero]').addEventListener('click', function () { azzera(); this.blur(); });
    sel.addEventListener('change', function () { azzera(); this.blur(); });
    if (print) for (var i = 0; i < 1000; i++) estrai();
    render();
  }

  // ── L2-15 · widget: cento intervalli, un solo valore vero ──
  function coperturaWidget(print) {
    var box = document.getElementById('cp-box');
    if (!box) return;
    var sp = box.querySelector('[data-k="p"]'), sn = box.querySelector('[data-k="n"]'), sz = box.querySelector('select');
    var root = box.querySelector('svg'), out = box.querySelector('.wc-out');
    var r, tot, coperti;

    function frame() {
      var p = +sp.value, X = S.scale(0, 1, 40, 1060), base = 366;
      box.querySelector('[data-v="p"]').textContent = it(p, 2);
      box.querySelector('[data-v="n"]').textContent = sn.value;
      clear(root);
      line(root, 40, base, 1060, base, C.axis, 2);
      for (var t = 0; t <= 10; t += 2) {
        line(root, X(t / 10), base, X(t / 10), base + 7, C.axis, 2);
        // La tacca vicina a p lascia il posto all'etichetta «p vera».
        if (Math.abs(t / 10 - p) > .065) label(root, X(t / 10), base + 32, it(t / 10, 1), 's10-tick');
      }
      line(root, X(p), 4, X(p), base, C.model, 4);
      label(root, X(p), base + 32, 'p vera', 's10-small s10-model halo', { 'font-weight': 800 });
      return X;
    }
    // Nuovi valori: si riparte da zero, con lo stesso seme.
    function riparti() {
      r = PSI.random(1937); tot = 0; coperti = 0;
      frame();
      out.innerHTML = 'Ogni segmento sarà un sondaggio di ' + sn.value + ' risposte, con il suo intervallo: stima ± z · SE';
    }
    function cento() {
      var p = +sp.value, n = +sn.value, z = +sz.value, X = frame(), segs = svg('g', {}, null), qui = 0;
      for (var j = 0; j < 100; j++) {
        var k = 0;
        for (var i = 0; i < n; i++) if (r() < p) k++;
        var ph = k / n, se = Math.sqrt(ph * (1 - ph) / (n - 1)), a = ph - z * se, b = ph + z * se;
        var ok = a <= p + 1e-12 && p <= b + 1e-12;
        if (ok) qui++;
        line(segs, X(Math.max(0, a)) - 1, 8 + j * 3.55, X(Math.min(1, b)) + 1, 8 + j * 3.55, ok ? C.data : C.red, ok ? 2 : 2.8, { 'stroke-opacity': ok ? .75 : 1 });
      }
      root.insertBefore(segs, root.firstChild);
      tot += 100; coperti += qui;
      out.innerHTML = 'In questi 100 sondaggi: <b class="vera">' + qui + '</b> contengono p, <b class="lim">' + (100 - qui) +
        '</b> lo mancano · in tutti i ' + S.migliaia(tot) + ': <b class="vera">' + it(100 * coperti / tot, 1) + '%</b>';
    }
    [sp, sn].forEach(function (s) {
      s.addEventListener('input', riparti);
      s.addEventListener('change', function () { this.blur(); });
    });
    sz.addEventListener('change', function () { riparti(); cento(); this.blur(); });
    box.querySelector('[data-cento]').addEventListener('click', function () { cento(); this.blur(); });
    box.querySelector('[data-raro]').addEventListener('click', function () {
      sp.value = .05; sn.value = 20; sz.value = '1.96';
      riparti(); cento(); this.blur();
    });
    riparti();
    if (print) cento();
  }

  function widget() {
    var print = /print-pdf/.test(location.search);
    bootstrapWidget(print);
    coperturaWidget(print);
  }

  return { widget: widget };
})();
