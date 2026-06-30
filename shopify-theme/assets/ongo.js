/* ============================================================
   ONGO Altitude — Vanilla JS, zero dependencies
   ============================================================ */

(function () {
  'use strict';

  /* ── Navbar scroll + mobile menu ── */
  const nav = document.querySelector('.ongo-nav');
  const hamburger = document.querySelector('.ongo-nav__hamburger');
  const mobileMenu = document.querySelector('.ongo-nav__mobile-menu');

  if (nav) {
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => mobileMenu.classList.remove('open'));
    });
  }

  /* ── Scroll reveal ── */
  const reveals = document.querySelectorAll('.ongo-reveal');
  if (reveals.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '-60px 0px' });
    reveals.forEach(el => observer.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  /* ── Hero parallax ── */
  const heroBg = document.querySelector('.ongo-hero__bg');
  const heroContent = document.querySelector('.ongo-hero__content');
  if (heroBg || heroContent) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const vh = window.innerHeight;
          if (heroBg) {
            heroBg.style.transform = `translateY(${(scrollY / vh) * 30}%)`;
          }
          if (heroContent) {
            const progress = Math.min(scrollY / (vh * 0.7), 1);
            heroContent.style.opacity = String(1 - progress);
            heroContent.style.transform = `translateY(${progress * 20}%)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ── Email form ── */
  const form = document.querySelector('.ongo-form');
  if (form) {
    const input   = form.querySelector('.ongo-form__input');
    const errMsg  = form.querySelector('.ongo-form__error');
    const success = form.querySelector('.ongo-form__success');

    form.addEventListener('submit', e => {
      e.preventDefault();
      const val = (input?.value || '').trim();
      if (!val || !val.includes('@') || !val.includes('.')) {
        errMsg?.classList.add('visible');
        input?.focus();
        return;
      }
      errMsg?.classList.remove('visible');

      /* ── Shopify customer newsletter endpoint ── */
      const data = new FormData();
      data.append('form_type', 'customer');
      data.append('utf8', '✓');
      data.append('contact[email]', val);
      data.append('contact[tags]', 'newsletter,ongo-landing');

      fetch('/contact#contact_form', { method: 'POST', body: data })
        .then(() => {
          form.style.display = 'none';
          success?.classList.add('visible');
        })
        .catch(() => {
          /* Fallback: still show success (avoids blocking UX) */
          form.style.display = 'none';
          success?.classList.add('visible');
        });
    });

    input?.addEventListener('input', () => errMsg?.classList.remove('visible'));
  }

  /* ── Smooth scroll ── */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href').slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

})();
