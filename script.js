/* ============================================================
   Éclat Atelier — script.js
   Handles: Navbar, Mobile Menu, Scroll Reveal, Form Validation
   ============================================================ */

/* ── 1. Sticky Navbar: add shadow on scroll ── */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });
})();


/* ── 2. Mobile Hamburger Menu ── */
(function initMobileMenu() {
  const hamburger   = document.getElementById('hamburger');
  const mobileMenu  = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (!hamburger || !mobileMenu) return;

  function toggleMenu(open) {
    if (open) {
      mobileMenu.classList.remove('hidden');
      hamburger.classList.add('open');
      document.body.style.overflow = 'hidden';
    } else {
      mobileMenu.classList.add('hidden');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  hamburger.addEventListener('click', () => {
    const isOpen = !mobileMenu.classList.contains('hidden');
    toggleMenu(!isOpen);
  });

  // Close when a link is clicked
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
      toggleMenu(false);
    }
  });
})();


/* ── 3. Scroll Reveal Animation ── */
(function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Unobserve after reveal for performance
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px',
  });

  revealEls.forEach(el => observer.observe(el));
})();


/* ── 4. Active Nav Link Highlighting on Scroll ── */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id], footer[id]');
  const navLinks = document.querySelectorAll('nav ul a[href^="#"]');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.remove('text-gold');
          if (link.getAttribute('href') === `#${entry.target.id}`) {
            link.classList.add('text-gold');
          }
        });
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(sec => observer.observe(sec));
})();


/* ── 5. Booking Form Validation ── */
(function initFormValidation() {
  const form    = document.getElementById('booking-form');
  if (!form) return;

  const fields = {
    'f-name'   : { label: 'Full name',    validate: v => v.trim().length >= 2 },
    'f-phone'  : { label: 'Phone number', validate: v => /^[\d\s\+\-\(\)]{7,}$/.test(v.trim()) },
    'f-email'  : { label: 'Email',        validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) },
    'f-service': { label: 'Service',      validate: v => v !== '' },
    'f-date'   : { label: 'Date',         validate: v => v !== '' },
    'f-time'   : { label: 'Time',         validate: v => v !== '' },
  };

  function showError(input, msg) {
    input.classList.add('border-rose');
    input.classList.remove('border-blush');
    const errEl = input.nextElementSibling;
    if (errEl && errEl.classList.contains('err-msg')) {
      errEl.textContent = msg;
      errEl.classList.remove('hidden');
    }
  }

  function clearError(input) {
    input.classList.remove('border-rose');
    input.classList.add('border-blush');
    const errEl = input.nextElementSibling;
    if (errEl && errEl.classList.contains('err-msg')) {
      errEl.textContent = '';
      errEl.classList.add('hidden');
    }
  }

  // Live validation on blur
  Object.keys(fields).forEach(id => {
    const input = document.getElementById(id);
    if (!input) return;
    input.addEventListener('blur', () => {
      const { label, validate } = fields[id];
      if (!validate(input.value)) {
        showError(input, `${label} is required.`);
      } else {
        clearError(input);
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    Object.keys(fields).forEach(id => {
      const input = document.getElementById(id);
      if (!input) return;
      const { label, validate } = fields[id];
      if (!validate(input.value)) {
        showError(input, `${label} is required.`);
        valid = false;
      } else {
        clearError(input);
      }
    });

    if (!valid) return;

    // Set min date validation
    const dateInput = document.getElementById('f-date');
    if (dateInput && dateInput.value) {
      const chosen = new Date(dateInput.value);
      const today  = new Date();
      today.setHours(0, 0, 0, 0);
      if (chosen < today) {
        showError(dateInput, 'Please choose a future date.');
        return;
      }
    }

    // Success state
    const successEl = document.getElementById('form-success');
    if (successEl) {
      successEl.classList.remove('hidden');
      successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    // Reset after 4 s
    setTimeout(() => {
      form.reset();
      if (successEl) successEl.classList.add('hidden');
    }, 5000);
  });
})();


/* ── 6. Set minimum date for date input ── */
(function setMinDate() {
  const dateInput = document.getElementById('f-date');
  if (!dateInput) return;
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
})();


/* ── 7. Smooth-scroll for anchor links (polyfill fallback) ── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();


/* ── 8. Gallery lightbox (simple overlay) ── */
(function initLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item img');
  if (!galleryItems.length) return;

  // Create overlay
  const overlay = document.createElement('div');
  overlay.id = 'lightbox-overlay';
  overlay.className = 'fixed inset-0 z-[200] bg-black/80 flex items-center justify-center hidden';
  overlay.innerHTML = `
    <button id="lb-close" class="absolute top-5 right-6 text-white text-3xl font-sans hover:text-gold transition-colors" aria-label="Close">✕</button>
    <img id="lb-img" src="" alt="" class="max-w-[90vw] max-h-[85vh] rounded-2xl object-contain shadow-2xl" />
  `;
  document.body.appendChild(overlay);

  const lbImg   = overlay.querySelector('#lb-img');
  const lbClose = overlay.querySelector('#lb-close');

  galleryItems.forEach(img => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => {
      lbImg.src = img.src.replace(/w=\d+/, 'w=1400');
      lbImg.alt = img.alt;
      overlay.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    overlay.classList.add('hidden');
    document.body.style.overflow = '';
  }

  lbClose.addEventListener('click', closeLightbox);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });
})();


/* ── 9. Animated stat counters ── */
(function initCounters() {
  const statEls = document.querySelectorAll('.stat-num');
  if (!statEls.length) return;

  const targets = [3.5, 5000];
  let animated = false;

  function animateCount(el, target, decimals) {
    const duration = 1800;
    const start    = performance.now();
    function step(now) {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      const val = ease * target;
      el.childNodes[0].textContent = decimals
        ? val.toFixed(1)
        : Math.floor(val).toLocaleString();
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver((entries) => {
    if (entries.some(e => e.isIntersecting) && !animated) {
      animated = true;
      statEls.forEach((el, i) => animateCount(el, targets[i], i === 0));
    }
  }, { threshold: 0.5 });

  statEls.forEach(el => observer.observe(el));
})();
