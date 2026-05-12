// 屏東補助旅遊 — 共用 JS
// Mobile nav toggle、footer 年份、首頁 hero 輪播、滾動觸發 nav 背景

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    setupMobileNav();
    setupFooterYear();
    setupScrollNav();
    setupHeroCarousel();
  });

  // ─── Mobile nav hamburger ───
  function setupMobileNav() {
    const trigger = document.querySelector('.nav-mobile-trigger');
    const tabs = document.querySelector('.nav-tabs');
    if (!trigger || !tabs) return;
    trigger.addEventListener('click', function () {
      tabs.classList.toggle('open');
      const isOpen = tabs.classList.contains('open');
      trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  // ─── Footer year ───
  function setupFooterYear() {
    const yearEl = document.querySelector('[data-year]');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  // ─── Scroll-triggered nav background (home only) ───
  function setupScrollNav() {
    if (!document.body.classList.contains('home')) return;
    const nav = document.querySelector('.nav');
    if (!nav) return;
    const threshold = 80;

    function update() {
      if (window.scrollY > threshold) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  // ─── Home hero carousel ───
  function setupHeroCarousel() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dot');
    if (slides.length < 2) return;

    let current = 0;
    let timer = null;
    const INTERVAL = 5500;

    function show(i) {
      slides.forEach((s, idx) => s.classList.toggle('active', idx === i));
      dots.forEach((d, idx) => d.classList.toggle('active', idx === i));
      current = i;
    }
    function next() { show((current + 1) % slides.length); }
    function start() { timer = setInterval(next, INTERVAL); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        show(i);
        stop(); start(); // reset timer on manual nav
      });
    });

    // Pause on hover (desktop)
    const hero = document.querySelector('.hero');
    if (hero) {
      hero.addEventListener('mouseenter', stop);
      hero.addEventListener('mouseleave', start);
    }

    start();
  }
})();
