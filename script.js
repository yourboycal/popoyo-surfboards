/* Popoyo Surfboards — no libraries. */

(function () {
  'use strict';

  /* Footer year stays correct forever */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
