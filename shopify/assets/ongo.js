/* ============================================================
   ONGO — Scroll animations & interactions
   Vanilla JS, zero dependencies
   ============================================================ */

(function () {
  'use strict';

  /* ── Navbar scroll state ── */
  const nav = document.querySelector('.ongo-nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── Scroll reveal (IntersectionObserver) ── */
  const reveals = document.querySelectorAll('.ongo-reveal');
  if (reveals.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '-60px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  }

  /* ── Hero parallax ── */
  const heroBg = document.querySelector('.ongo-hero__bg');
  if (heroBg) {
    let ticking = false;
    const parallax = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const progress = window.scrollY / window.innerHeight;
          heroBg.style.transform = `translateY(${progress * 30}%)`;
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', parallax, { passive: true });
  }

  /* ── Hero text fade on scroll ── */
  const heroContent = document.querySelector('.ongo-hero__content');
  if (heroContent) {
    let ticking2 = false;
    window.addEventListener('scroll', () => {
      if (!ticking2) {
        requestAnimationFrame(() => {
          const progress = Math.min(window.scrollY / (window.innerHeight * 0.7), 1);
          heroContent.style.opacity = 1 - progress;
          heroContent.style.transform = `translateY(${progress * 20}%)`;
          ticking2 = false;
        });
        ticking2 = true;
      }
    }, { passive: true });
  }

  /* ── Email form ── */
  const form = document.querySelector('.ongo-form');
  if (form) {
    const input   = form.querySelector('.ongo-form__input');
    const error   = form.querySelector('.ongo-form__error');
    const success = form.querySelector('.ongo-form__success');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = (input?.value || '').trim();

      if (!val || !val.includes('@')) {
        error?.classList.add('visible');
        return;
      }
      error?.classList.remove('visible');
      form.style.display = 'none';
      success?.classList.add('visible');

      /* Remove Shopify form action logic here if using Klaviyo / newsletter app */
    });

    input?.addEventListener('input', () => error?.classList.remove('visible'));
  }

  /* ── Mobile nav toggle ── */
  const hamburger = document.querySelector('.ongo-nav__hamburger');
  const navLinks  = document.querySelector('.ongo-nav__links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const open = navLinks.style.display === 'flex';
      navLinks.style.display = open ? '' : 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '100%';
      navLinks.style.left = '0';
      navLinks.style.right = '0';
      navLinks.style.background = 'rgba(15,15,16,.98)';
      navLinks.style.padding = '24px 24px 32px';
      navLinks.style.gap = '20px';
    });
  }

  /* ── Smooth scroll for anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();
