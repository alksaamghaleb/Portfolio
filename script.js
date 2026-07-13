/* ══════════════════════════════════════════
   ALKSAAM GHALEB — SCRIPT.JS
   Typed text, scroll effects, form validation
══════════════════════════════════════════ */

(function () {
  'use strict';

  /* ─────────────── TYPED TEXT ─────────────── */
  const typedEl = document.getElementById('typedText');
  const phrases = [
    'creating with AI.',
    'building digital ideas.',
    'exploring technology.',
    'growing online communities.',
    'translating between worlds.',
    'turning ideas into projects.',
  ];
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    const current = phrases[phraseIndex];
    if (isDeleting) {
      typedEl.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typedEl.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    let speed = isDeleting ? 55 : 85;

    if (!isDeleting && charIndex === current.length) {
      speed = 1900;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      speed = 380;
    }

    setTimeout(typeEffect, speed);
  }

  typeEffect();

  /* ─────────────── FOOTER YEAR ─────────────── */
  const footerYear = document.getElementById('footerYear');
  if (footerYear) footerYear.textContent = new Date().getFullYear();

  /* ─────────────── NAVBAR SCROLL + ACTIVE LINK ─────────────── */
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTopBtn');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    const scrollY = window.scrollY;

    // Scrolled class
    navbar.classList.toggle('scrolled', scrollY > 60);

    // Back to top visibility
    backToTop.classList.toggle('visible', scrollY > 400);

    // Active nav link
    sections.forEach(section => {
      const top = section.offsetTop - 130;
      const bottom = top + section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (link) {
        if (scrollY >= top && scrollY < bottom) {
          navLinks.forEach(l => l.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ─────────────── SMOOTH SCROLLING ─────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });

      // Close mobile nav if open
      const navCollapse = document.getElementById('navMenu');
      if (navCollapse && navCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapse);
        bsCollapse.hide();
      }
    });
  });

  /* ─────────────── SCROLL REVEAL (Intersection Observer) ─────────────── */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  // Auto-apply reveal to key elements
  const revealTargets = document.querySelectorAll(
    '.project-card, .skills-card, .about-card, .contact-info-card, .tech-pill, .pillar-item, .skill-tag-item'
  );
  revealTargets.forEach((el, i) => {
    el.setAttribute('data-reveal', '');
    el.setAttribute('data-reveal-delay', Math.min((i % 5) + 1, 5));
    revealObserver.observe(el);
  });

  /* ─────────────── PARALLAX HERO PARTICLES ─────────────── */
  document.addEventListener('mousemove', (e) => {
    const moveX = (e.clientX / window.innerWidth - 0.5) * 18;
    const moveY = (e.clientY / window.innerHeight - 0.5) * 18;
    document.querySelectorAll('.particle').forEach((p, i) => {
      const f = (i % 3 + 1) * 0.28;
      p.style.transform = `translate(${moveX * f}px, ${moveY * f}px)`;
    });
  });

  /* ─────────────── CONTACT FORM VALIDATION ─────────────── */
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const submitBtn = document.getElementById('submitFormBtn');
  const btnText = submitBtn.querySelector('.btn-text');
  const btnLoading = submitBtn.querySelector('.btn-loading');
  const messageField = document.getElementById('contactMessage');
  const charCount = document.getElementById('charCount');
  const MAX_CHARS = 500;

  // Character counter
  messageField.addEventListener('input', () => {
    const len = Math.min(messageField.value.length, MAX_CHARS);
    if (messageField.value.length > MAX_CHARS) {
      messageField.value = messageField.value.substring(0, MAX_CHARS);
    }
    charCount.textContent = `${len} / ${MAX_CHARS}`;
    charCount.style.color = len >= MAX_CHARS ? '#f87171' : '';
  });

  // Validation rules
  const validators = {
    name: {
      el: document.getElementById('contactName'),
      errEl: document.getElementById('nameError'),
      validate(val) {
        if (!val.trim()) return 'Full name is required.';
        if (val.trim().length < 2) return 'Name must be at least 2 characters.';
        if (val.trim().length > 80) return 'Name is too long.';
        return '';
      }
    },
    email: {
      el: document.getElementById('contactEmailField'),
      errEl: document.getElementById('emailError'),
      validate(val) {
        if (!val.trim()) return 'Email address is required.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim()))
          return 'Please enter a valid email address.';
        return '';
      }
    },
    subject: {
      el: document.getElementById('contactSubject'),
      errEl: document.getElementById('subjectError'),
      validate(val) {
        if (!val.trim()) return 'Subject is required.';
        if (val.trim().length < 4) return 'Subject must be at least 4 characters.';
        if (val.trim().length > 120) return 'Subject is too long.';
        return '';
      }
    },
    message: {
      el: document.getElementById('contactMessage'),
      errEl: document.getElementById('messageError'),
      validate(val) {
        if (!val.trim()) return 'Message is required.';
        if (val.trim().length < 20) return 'Message must be at least 20 characters.';
        return '';
      }
    }
  };

  function validateField(key) {
    const rule = validators[key];
    const val = rule.el.value;
    const error = rule.validate(val);
    rule.errEl.textContent = error;
    rule.el.classList.toggle('error', !!error);
    rule.el.classList.toggle('success', !error && val.trim().length > 0);
    return !error;
  }

  // Live validation
  Object.keys(validators).forEach(key => {
    const { el } = validators[key];
    el.addEventListener('blur', () => validateField(key));
    el.addEventListener('input', () => { if (el.classList.contains('error')) validateField(key); });
  });

  // Shake animation injection
  const shakeStyle = document.createElement('style');
  shakeStyle.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      20%       { transform: translateX(-8px); }
      40%       { transform: translateX(8px); }
      60%       { transform: translateX(-5px); }
      80%       { transform: translateX(5px); }
    }
  `;
  document.head.appendChild(shakeStyle);

  // Form submit
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    let isValid = true;
    Object.keys(validators).forEach(key => {
      if (!validateField(key)) isValid = false;
    });

    if (!isValid) {
      const firstErr = contactForm.querySelector('.form-control-custom.error');
      if (firstErr) {
        firstErr.style.animation = 'shake 0.4s ease';
        firstErr.addEventListener('animationend', () => { firstErr.style.animation = ''; }, { once: true });
        firstErr.focus();
      }
      return;
    }

    // Show loading
    submitBtn.disabled = true;
    btnText.classList.add('d-none');
    btnLoading.classList.remove('d-none');

    // Simulate send (1.8 s)
    setTimeout(() => {
      submitBtn.disabled = false;
      btnText.classList.remove('d-none');
      btnLoading.classList.add('d-none');

      // Reset form
      contactForm.reset();
      charCount.textContent = '0 / 500';
      Object.keys(validators).forEach(key => {
        validators[key].el.classList.remove('error', 'success');
        validators[key].errEl.textContent = '';
      });

      // Show success message
      formSuccess.style.display = 'flex';
      setTimeout(() => { formSuccess.style.display = 'none'; }, 6000);
    }, 1800);
  });

})();
