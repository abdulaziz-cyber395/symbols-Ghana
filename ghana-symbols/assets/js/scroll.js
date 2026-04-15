/* ================================================================
   scroll.js — Scroll Reveal Animations & Back-to-Top
   ================================================================ */

(function () {
  'use strict';

  /* ── Scroll reveal ── */
  const revealEls = document.querySelectorAll('.reveal');

  if (revealEls.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -48px 0px'
    });

    revealEls.forEach(el => observer.observe(el));
  } else {
    /* Fallback: show everything immediately */
    revealEls.forEach(el => el.classList.add('visible'));
  }

  /* ── Back to top ── */
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  const onScroll = () => {
    btn.classList.toggle('visible', window.scrollY > 320);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    /* Move focus to top for accessibility */
    const firstH = document.querySelector('h1, main, [role="main"]');
    if (firstH) firstH.focus({ preventScroll: true });
  });

})();
