/* Dev For Store — landing page behaviour.
   Vanilla JS only, no libraries. Safe when JS is off:
   content stays visible because the hidden reveal state
   is only applied once this script adds the "js" class. */
(function () {
  'use strict';

  var doc = document.documentElement;
  doc.classList.add('js');

  var header = document.querySelector('.site-header');
  var toTop = document.querySelector('.to-top');

  /* Sticky header background + back-to-top visibility on scroll. */
  function onScroll() {
    var y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle('scrolled', y > 8);
    if (toTop) toTop.classList.toggle('show', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* Scroll-reveal: fade cards and headings in as they enter view. */
  var revealEls = document.querySelectorAll('.reveal');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) {
    for (var i = 0; i < revealEls.length; i++) revealEls[i].classList.add('visible');
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* Live search: filter the 8 app cards by name as you type. */
  var search = document.getElementById('app-search');
  var cards = Array.prototype.slice.call(document.querySelectorAll('.app-card'));
  var empty = document.getElementById('app-empty');
  var count = document.getElementById('app-count');
  var total = cards.length;

  function filter() {
    var q = (search.value || '').trim().toLowerCase();
    var shown = 0;
    cards.forEach(function (card) {
      var name = (card.getAttribute('data-name') || '').toLowerCase();
      var hit = !q || name.indexOf(q) !== -1;
      card.classList.toggle('hidden', !hit);
      if (hit) shown++;
    });
    if (empty) empty.hidden = shown !== 0;
    if (count) count.textContent = q ? shown + ' of ' + total + ' apps' : total + ' apps';
  }

  if (search) search.addEventListener('input', filter);
})();
