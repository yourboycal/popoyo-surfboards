/* Popoyo Surfboards — no libraries. */

(function () {
  'use strict';

  /* Footer year stays correct forever */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Photo slider ---------- */
  var slider = document.getElementById('slider');
  if (!slider) return;

  var slides = Array.prototype.slice.call(slider.querySelectorAll('.slide'));
  var dotsBox = slider.querySelector('.slider-dots');
  var current = 0;
  var timer = null;
  var DELAY = 5000;

  var stillPreferred = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Build one dot per slide */
  var dots = slides.map(function (_, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-label', 'Photo ' + (i + 1) + ' of ' + slides.length);
    b.addEventListener('click', function () { go(i); restart(); });
    dotsBox.appendChild(b);
    return b;
  });

  function go(n) {
    current = (n + slides.length) % slides.length;
    slides.forEach(function (s, i) { s.classList.toggle('is-active', i === current); });
    dots.forEach(function (d, i) { d.setAttribute('aria-selected', String(i === current)); });
  }

  function next() { go(current + 1); }
  function prev() { go(current - 1); }

  function start() { if (!stillPreferred) timer = setInterval(next, DELAY); }
  function stop() { clearInterval(timer); timer = null; }
  function restart() { stop(); start(); }

  slider.querySelector('.next').addEventListener('click', function () { next(); restart(); });
  slider.querySelector('.prev').addEventListener('click', function () { prev(); restart(); });

  /* Don't advance under someone's cursor, or while they're tabbing through it */
  slider.addEventListener('mouseenter', stop);
  slider.addEventListener('mouseleave', start);
  slider.addEventListener('focusin', stop);
  slider.addEventListener('focusout', start);

  /* Or when the tab is in the background */
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop(); else restart();
  });

  /* Arrow keys when the slider has focus */
  slider.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { next(); restart(); }
    if (e.key === 'ArrowLeft')  { prev(); restart(); }
  });

  /* Swipe on touch */
  var x0 = null;
  slider.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  slider.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 45) { dx < 0 ? next() : prev(); restart(); }
    x0 = null;
  }, { passive: true });

  go(0);
  start();
})();
