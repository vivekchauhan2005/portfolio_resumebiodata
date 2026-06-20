/* =========================================================
   SCRIPT.JS
   Handles: loading screen, dark mode toggle, mobile menu,
   ripple buttons, animated counters, skill progress bars,
   contact form validation/submission, back-to-top, footer year.
   ========================================================= */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initLoadingScreen();
    initDarkMode();
    initMobileMenu();
    initRippleButtons();
    initCounters();
    initSkillBars();
    initContactForm();
    initBackToTop();
    initFooterYear();
  });

  /* ---------- Loading screen ---------- */
  function initLoadingScreen() {
    const loader = document.getElementById('loading-screen');
    if (!loader) return;

    window.addEventListener('load', function () {
      setTimeout(function () {
        loader.classList.add('loaded');
        document.body.style.overflow = '';
      }, 600);
    });

    // Safety fallback in case 'load' is slow to fire
    setTimeout(function () {
      loader.classList.add('loaded');
    }, 4000);
  }

  /* ---------- Dark mode ---------- */
  function initDarkMode() {
    const toggle = document.getElementById('themeToggle');
    if (!toggle) return;

    const icon = toggle.querySelector('i');
    const stored = localStorage.getItem('vc-theme');

    if (stored === 'dark') {
      document.body.classList.add('dark-mode');
      setIcon(true);
    }

    toggle.addEventListener('click', function () {
      const isDark = document.body.classList.toggle('dark-mode');
      localStorage.setItem('vc-theme', isDark ? 'dark' : 'light');
      setIcon(isDark);
    });

    function setIcon(isDark) {
      if (!icon) return;
      icon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
  }

  /* ---------- Mobile menu ---------- */
  function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    if (!hamburger || !navLinks) return;

    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', function () {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }

  /* ---------- Ripple effect on buttons ---------- */
  function initRippleButtons() {
    document.querySelectorAll('.ripple').forEach((btn) => {
      btn.addEventListener('click', function (e) {
        const rect = btn.getBoundingClientRect();
        const ripple = document.createElement('span');
        const size = Math.max(rect.width, rect.height);

        ripple.className = 'ripple-effect';
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = e.clientX - rect.left - size / 2 + 'px';
        ripple.style.top = e.clientY - rect.top - size / 2 + 'px';

        btn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 650);
      });
    });
  }

  /* ---------- Animated counters (About stats) ---------- */
  function initCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    if (!statNumbers.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const card = el.closest('.stat-card');
          card && card.classList.add('in-view');
          animateCount(el);
          observer.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );

    statNumbers.forEach((el) => observer.observe(el));
  }

  function animateCount(el) {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const isFloat = !Number.isInteger(target);
    const duration = 1400;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      const value = target * eased;

      el.textContent = (isFloat ? value.toFixed(1) : Math.round(value)) + suffix;

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = (isFloat ? target.toFixed(1) : target) + suffix;
      }
    }

    requestAnimationFrame(tick);
  }

  /* ---------- Skill progress bars ---------- */
  function initSkillBars() {
    const skillItems = document.querySelectorAll('.skill-item');
    if (!skillItems.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const item = entry.target;
          const fill = item.querySelector('.skill-bar-fill');
          const level = item.dataset.level || 0;
          if (fill) {
            requestAnimationFrame(() => {
              fill.style.width = level + '%';
            });
          }
          observer.unobserve(item);
        });
      },
      { threshold: 0.3 }
    );

    skillItems.forEach((item) => observer.observe(item));
  }

  /* ---------- Contact form ---------- */
  function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const submitBtn = document.getElementById('submitBtn');
    const successMsg = document.getElementById('formSuccess');

    const fields = {
      name: { input: document.getElementById('name'), error: document.getElementById('nameError') },
      email: { input: document.getElementById('email'), error: document.getElementById('emailError') },
      subject: { input: document.getElementById('subject'), error: document.getElementById('subjectError') },
      message: { input: document.getElementById('message'), error: document.getElementById('messageError') },
    };

    function validate() {
      let isValid = true;

      if (!fields.name.input.value.trim()) {
        setError(fields.name, 'Please enter your name.');
        isValid = false;
      } else {
        clearError(fields.name);
      }

      const emailVal = fields.email.input.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailVal || !emailPattern.test(emailVal)) {
        setError(fields.email, 'Please enter a valid email address.');
        isValid = false;
      } else {
        clearError(fields.email);
      }

      if (!fields.subject.input.value.trim()) {
        setError(fields.subject, 'Please add a short subject.');
        isValid = false;
      } else {
        clearError(fields.subject);
      }

      if (!fields.message.input.value.trim()) {
        setError(fields.message, 'Please write a short message.');
        isValid = false;
      } else {
        clearError(fields.message);
      }

      return isValid;
    }

    function setError(field, msg) {
      field.input.classList.add('invalid');
      field.error.textContent = msg;
    }

    function clearError(field) {
      field.input.classList.remove('invalid');
      field.error.textContent = '';
    }

    Object.values(fields).forEach((field) => {
      field.input.addEventListener('input', () => clearError(field));
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) return;

      submitBtn.classList.add('loading');
      successMsg.classList.remove('show');

      const name = fields.name.input.value.trim();
      const email = fields.email.input.value.trim();
      const subject = fields.subject.input.value.trim();
      const message = fields.message.input.value.trim();

      const mailBody =
        'Name: ' + name + '\nEmail: ' + email + '\n\n' + message;

      const mailtoLink =
        'mailto:vkChauhan2022@gmail.com' +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(mailBody);

      // Simulate a short send delay for the loading state, then hand off to the mail client
      setTimeout(function () {
        submitBtn.classList.remove('loading');
        successMsg.classList.add('show');
        window.location.href = mailtoLink;
        form.reset();
      }, 900);
    });
  }

  /* ---------- Back to top ---------- */
  function initBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Footer year ---------- */
  function initFooterYear() {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }
})();
