/* Enfoca el contenido sin alterar el hash que usa el router de la app. */
(function () {
  'use strict';

  let indicadorTimer = null;

  document.querySelectorAll('a.saltar').forEach(function (enlace) {
    enlace.addEventListener('click', function (evento) {
      const destino = document.getElementById(enlace.getAttribute('href').slice(1));
      if (!destino) return;

      evento.preventDefault();
      destino.focus({ preventScroll: true });

      const titulo = destino.querySelector('.vista:not([hidden]) h1') || destino.querySelector('h1');
      if (titulo) {
        window.clearTimeout(indicadorTimer);
        titulo.classList.remove('saltar-indicador');
        void titulo.offsetWidth;
        titulo.classList.add('saltar-indicador');
        indicadorTimer = window.setTimeout(function () {
          titulo.classList.remove('saltar-indicador');
        }, 1800);
      }

      const movimientoReducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      destino.scrollIntoView({ block: 'start', behavior: movimientoReducido ? 'auto' : 'smooth' });
    });
  });
})();
