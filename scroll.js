/* =========================================================
   SCROLL.JS
   Handles: AOS init, sticky navbar, scroll progress bar,
   active-section nav highlighting, parallax background,
   back-to-top visibility.
   ========================================================= */

(function () {
  'use strict';

  /* ---------- AOS init ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 700,
        easing: 'ease-out-cubic',
        once: true,
        offset: 60,
      });
    }
  });

  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section, header.hero');

  let ticking = false;

  function updateOnScroll() {
    const scrollY = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    /* Sticky navbar background */
    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 40);
    }

    /* Scroll progress bar */
    if (scrollProgress && docHeight > 0) {
      const progress = (scrollY / docHeight) * 100;
      scrollProgress.style.width = progress + '%';
    }

    /* Back to top visibility */
    if (backToTop) {
      backToTop.classList.toggle('visible', scrollY > 500);
    }

    /* Active section -> active nav link */
    let currentSectionId = 'home';
    const triggerPoint = scrollY + window.innerHeight * 0.35;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (triggerPoint >= top && triggerPoint < top + height) {
        currentSectionId = section.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === currentSectionId);
    });

    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(updateOnScroll);
      ticking = true;
    }
  });

  /* Run once on load to set initial state */
  window.addEventListener('load', updateOnScroll);

  /* ---------- Parallax for hero blobs / shapes ---------- */
  const blobs = document.querySelectorAll('.blob');
  const heroEl = document.querySelector('.hero');

  if (heroEl && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    heroEl.addEventListener('mousemove', function (e) {
      const rect = heroEl.getBoundingClientRect();
      const xPercent = (e.clientX - rect.left) / rect.width - 0.5;
      const yPercent = (e.clientY - rect.top) / rect.height - 0.5;

      blobs.forEach((blob, i) => {
        const strength = (i + 1) * 14;
        blob.style.transform =
          'translate(' + xPercent * strength + 'px, ' + yPercent * strength + 'px)';
      });
    });
  }

  /* ---------- Smooth scroll for in-page nav links (fallback for older browsers) ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length <= 1) return;
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const navHeight = navbar ? navbar.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.pageYOffset - navHeight + 1;

      window.scrollTo({ top: top, behavior: 'smooth' });

      /* Close mobile menu if open */
      const navLinksEl = document.getElementById('navLinks');
      const hamburger = document.getElementById('hamburger');
      if (navLinksEl && navLinksEl.classList.contains('open')) {
        navLinksEl.classList.remove('open');
        hamburger && hamburger.classList.remove('active');
      }
    });
  });
})();
