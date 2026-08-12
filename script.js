/* Popoyo Surfboards — no libraries. */

(function () {
  'use strict';

  var header = document.getElementById('siteHeader');

  /* Header background appears once you scroll off the hero */
  function onScroll() {
    header.classList.toggle('is-stuck', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Footer year stays correct forever */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
