/*
 * Soluzioni da scoprire un passo alla volta (pagina dell'esercitazione).
 *
 *   <div class="psi-passi" markdown="1">
 *
 *   <div class="psi-passo" markdown="1">
 *   **Titolo del passo.** Testo del passo, con formule e tabelle.
 *   </div>
 *
 *   <div class="psi-passo" markdown="1">
 *   ...
 *   </div>
 *
 *   </div>
 *
 * All'apertura della pagina i passi sono nascosti. Ogni clic sul pulsante ne
 * mostra uno in più; «Nascondi i passi» li richiude tutti. Senza JavaScript,
 * in stampa e nei PDF i passi restano tutti visibili: li nasconde soltanto
 * la classe psi-passi-js, e solo sullo schermo (regole in extra.css).
 */
(function () {
  'use strict';

  function setup(box) {
    if (box.classList.contains('psi-passi-js')) return;
    var passi = Array.prototype.filter.call(box.children, function (el) {
      return el.classList.contains('psi-passo');
    });
    var n = passi.length;
    if (!n) return;

    passi.forEach(function (p, i) {
      var num = document.createElement('span');
      num.className = 'psi-passo-num';
      num.textContent = 'Passo ' + (i + 1) + ' di ' + n;
      p.insertBefore(num, p.firstChild);
    });

    var bar = document.createElement('div');
    bar.className = 'psi-passi-bar';
    var next = document.createElement('button');
    next.type = 'button';
    next.className = 'md-button md-button--primary psi-passi-next';
    var reset = document.createElement('button');
    reset.type = 'button';
    reset.className = 'md-button psi-passi-reset';
    reset.textContent = 'Nascondi i passi';
    var fine = document.createElement('span');
    fine.className = 'psi-passi-fine';
    fine.textContent = 'Soluzione completa';
    bar.appendChild(next);
    bar.appendChild(fine);
    bar.appendChild(reset);
    box.appendChild(bar);
    box.setAttribute('aria-live', 'polite');

    var shown = 0;
    function render() {
      passi.forEach(function (p, i) { p.classList.toggle('psi-visto', i < shown); });
      next.hidden = shown >= n;
      fine.hidden = shown < n;
      reset.hidden = shown === 0;
      if (shown < n) {
        next.textContent = shown === 0
          ? 'Mostra il primo passo (1 di ' + n + ')'
          : 'Mostra il passo ' + (shown + 1) + ' di ' + n;
      }
    }

    next.addEventListener('click', function () {
      if (shown >= n) return;
      shown += 1;
      passi[shown - 1].classList.add('psi-nuovo');
      setTimeout(function (p) { p.classList.remove('psi-nuovo'); }, 600, passi[shown - 1]);
      render();
      // Il passo nuovo spinge in basso il pulsante: lo riportiamo in vista,
      // così si può continuare a cliccare (o a premere Invio) senza scorrere.
      (shown < n ? next : reset).focus({ preventScroll: true });
      bar.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
    reset.addEventListener('click', function () {
      shown = 0;
      render();
      next.focus({ preventScroll: true });
      box.scrollIntoView({ block: 'nearest' });
    });

    box.classList.add('psi-passi-js');
    render();
  }

  function init() {
    document.querySelectorAll('.psi-passi').forEach(setup);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  // Con la navigazione istantanea di Material le pagine arrivano senza ricaricare.
  if (window.document$ && typeof window.document$.subscribe === 'function') {
    window.document$.subscribe(init);
  }
})();
