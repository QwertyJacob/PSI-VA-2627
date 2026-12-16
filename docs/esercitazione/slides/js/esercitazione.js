/*
 * Esercitazione: timer delle domande e QR della pagina con le soluzioni.
 * Il timer è quello della Settimana 10 (js/comuni.js, S10.timers): parte
 * con il frammento invisibile .ex-go; clic avvia o ferma, doppio clic azzera.
 */
window.ES = (function () {
  'use strict';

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

  // QR disegnato in locale con QRious (caricato da deck.js), anche senza rete.
  function qr() {
    document.querySelectorAll('.reveal .es-qr').forEach(function (a) {
      if (!window.QRious || a.querySelector('canvas')) return;
      var canvas = document.createElement('canvas');
      new QRious({ element: canvas, value: a.href, size: 600, level: 'M', padding: 0 });
      a.appendChild(canvas);
    });
  }

  return { timers: timers, qr: qr };
})();
