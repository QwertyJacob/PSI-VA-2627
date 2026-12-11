/*
 * Settimana 10: dai dati al modello (campioni, stime, intervallo di confidenza).
 * Utilità comuni alle scene (base: Settimana 9): testi SVG, numeri
 * all'italiana, assi, la funzione Φ e la densità normale, i timer degli
 * esercizi. Dati delle figure in dati.js; scene in lezione1.js e
 * lezione2.js.
 */
window.S10 = (function () {
  'use strict';
  var svg = PSI.svg, text = PSI.text;
  // Azzurro = valori veri e dati, arancio = limiti e modello,
  // verde = valore cercato, rosso = fuori dal margine, viola = terzo caso.
  var C = { data: '#38bdf8', model: '#fb923c', ok: '#38ef7d', third: '#c084fc', red: '#ff6b6b',
    text: '#edf2f7', muted: '#a0aec0', axis: '#8292a8', grid: '#ffffff22', dark: '#191919' };

  function label(root, x, y, value, cls, attrs) {
    return text(root, x, y, value, cls || 's10-label', Object.assign({ 'text-anchor': 'middle' }, attrs));
  }
  function line(root, x1, y1, x2, y2, color, width, extra) {
    return svg('line', Object.assign({ x1: x1, y1: y1, x2: x2, y2: y2, stroke: color, 'stroke-width': width || 3 }, extra), root);
  }
  function poly(root, pts, color, width, extra) {
    return svg('polyline', Object.assign({ points: pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '),
      fill: 'none', stroke: color, 'stroke-width': width || 3, 'stroke-linejoin': 'round' }, extra), root);
  }
  function area(root, pts, color, opacity) {
    return svg('polygon', { points: pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '),
      fill: color, 'fill-opacity': opacity == null ? .3 : opacity }, root);
  }
  // Numeri all'italiana: virgola decimale, meno tipografico.
  function it(x, digits) {
    return x.toFixed(digits).replace('.', ',').replace('-', '−');
  }
  function migliaia(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); }
  // Valori [v0, v1] → pixel [P0, P1] (anche decrescente, per gli assi verticali).
  function scale(v0, v1, P0, P1) {
    return function (v) { return P0 + (v - v0) * (P1 - P0) / (v1 - v0); };
  }

  // Φ della normale standard (Abramowitz–Stegun 7.1.26, errore < 1,5·10⁻⁷).
  function erf(x) {
    var s = x < 0 ? -1 : 1; x = Math.abs(x);
    var t = 1 / (1 + 0.3275911 * x);
    var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return s * y;
  }
  function Phi(z) { return 0.5 * (1 + erf(z / Math.SQRT2)); }
  function npdf(z) { return Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI); }


  // Densità normale con media m e deviazione standard s.
  function ndens(x, m, s) { var z = (x - m) / s; return Math.exp(-z * z / 2) / (s * Math.sqrt(2 * Math.PI)); }

  // Assi semplici: rettangolo di riferimento con tacche.
  function axes(root, box, xt, yt) {
    var g = svg('g', {}, root);
    line(g, box.x, box.y + box.h, box.x + box.w, box.y + box.h, C.axis, 2);
    line(g, box.x, box.y, box.x, box.y + box.h, C.axis, 2);
    (xt || []).forEach(function (t) {
      line(g, t[0], box.y + box.h, t[0], box.y + box.h + 7, C.axis, 2);
      label(g, t[0], box.y + box.h + 30, t[1], 's10-tick');
    });
    (yt || []).forEach(function (t) {
      line(g, box.x - 7, t[0], box.x, t[0], C.axis, 2);
      label(g, box.x - 12, t[0] + 8, t[1], 's10-tick', { 'text-anchor': 'end' });
    });
    return g;
  }

  // Timer degli esercizi: <div class="ex-timer" data-min="4">. Clic: avvia/pausa;
  // doppio clic: azzera. Un frammento .ex-go nella stessa slide lo azzera e lo avvia;
  // tornando indietro oltre quel frammento il timer si azzera.
  function timers(deck) {
    var all = [];
    document.querySelectorAll('.reveal .ex-timer').forEach(function (el) {
      var t = { el: el, total: +el.dataset.min * 60, left: 0, id: null };
      function show() {
        var s = Math.max(0, Math.ceil(t.left));
        el.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
        el.classList.toggle('done', t.left <= 0);
      }
      t.stop = function () { clearInterval(t.id); t.id = null; el.classList.remove('running'); };
      t.reset = function () { t.stop(); t.left = t.total; show(); };
      t.start = function () {
        if (t.id || t.left <= 0) return;
        var last = Date.now();
        el.classList.add('running');
        t.id = setInterval(function () {
          var now = Date.now();
          t.left -= (now - last) / 1000;
          last = now;
          show();
          if (t.left <= 0) t.stop();
        }, 250);
      };
      el.addEventListener('click', function () { if (t.id) t.stop(); else t.start(); });
      el.addEventListener('dblclick', function () { t.reset(); });
      t.reset();
      t.section = el.closest('section');
      all.push(t);
    });
    function find(fragment) {
      if (!fragment || !fragment.classList.contains('ex-go')) return null;
      var section = fragment.closest('section');
      return all.filter(function (t) { return t.section === section; })[0] || null;
    }
    deck.on('fragmentshown', function (e) { var t = find(e.fragment); if (t) { t.reset(); t.start(); } });
    deck.on('fragmenthidden', function (e) { var t = find(e.fragment); if (t) t.reset(); });
  }

  return { C: C, label: label, line: line, poly: poly, area: area, it: it, migliaia: migliaia, scale: scale,
    Phi: Phi, npdf: npdf, ndens: ndens, axes: axes, timers: timers };
})();
