/* ============================================================
   PIYUSH RAGHORTE — PORTFOLIO JAVASCRIPT
   Pure Vanilla JS — No external libraries
   ============================================================ */

'use strict';

/* ===========================
   1. DOM UTILITIES
   =========================== */

/**
 * Shorthand query selectors
 */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ===========================
   2. LOADING SCREEN
   =========================== */

(function initLoader() {
  const loader = $('#loader');
  if (!loader) return;

  // After CSS animation completes (~1.4s), hide the loader
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      // Remove from DOM after transition
      loader.addEventListener('transitionend', () => loader.remove(), { once: true });

      // Trigger initial reveal animations after load
      triggerReveal();
    }, 300);
  });
})();

/* ===========================
   3. SCROLL PROGRESS BAR
   =========================== */

(function initScrollProgress() {
  const bar = $('#scrollProgress');
  if (!bar) return;

  function updateProgress() {
    const scrollTop    = window.scrollY;
    const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
    const pct          = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width    = pct + '%';
    bar.setAttribute('aria-valuenow', Math.round(pct));
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
})();

/* ===========================
   4. NAVBAR — SCROLL & ACTIVE
   =========================== */

(function initNavbar() {
  const navbar     = $('#navbar');
  const hamburger  = $('#hamburger');
  const navMenu    = $('#navMenu');
  const navLinks   = $$('.nav__link');
  const sections   = $$('section[id]');

  if (!navbar) return;

  /* Scrolled class for glass effect */
  function onScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveLink();
  }

  /* Highlight active nav link based on scroll position */
  function updateActiveLink() {
    const scrollMid = window.scrollY + window.innerHeight / 2.5;
    let current = '';

    sections.forEach(section => {
      if (section.offsetTop <= scrollMid) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle(
        'active',
        link.getAttribute('data-section') === current
      );
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Hamburger toggle */
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    /* Close mobile menu on link click */
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    /* Close on outside click */
    document.addEventListener('click', e => {
      if (
        navMenu.classList.contains('open') &&
        !navMenu.contains(e.target) &&
        !hamburger.contains(e.target)
      ) {
        navMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });

    /* Close on Escape */
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        hamburger.focus();
      }
    });
  }

  /* Smooth scroll for all anchor links */
  $$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const id = anchor.getAttribute('href');
      if (id === '#') return;
      const target = $(id);
      if (!target) return;
      e.preventDefault();
      const offset = navbar.offsetHeight + 8;
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* ===========================
   5. TYPING ANIMATION
   =========================== */

(function initTyping() {
  const typingEl = $('#typingText');
  if (!typingEl) return;

  const phrases = [
    'CSBS Student',
    'Cloud Enthusiast',
    'DevOps Learner',
    'AWS Builder',
    'AI/ML Explorer',
    'Full-Stack Developer',
  ];

  let phraseIdx = 0;
  let charIdx   = 0;
  let deleting  = false;
  let paused    = false;

  const TYPE_SPEED   = 80;
  const DELETE_SPEED = 45;
  const PAUSE_AFTER  = 1800;
  const PAUSE_BEFORE = 400;

  function tick() {
    if (paused) return;

    const phrase = phrases[phraseIdx];

    if (!deleting) {
      // Typing
      typingEl.textContent = phrase.slice(0, ++charIdx);
      if (charIdx === phrase.length) {
        paused = true;
        setTimeout(() => { deleting = true; paused = false; tick(); }, PAUSE_AFTER);
        return;
      }
      setTimeout(tick, TYPE_SPEED);
    } else {
      // Deleting
      typingEl.textContent = phrase.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting  = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        paused    = true;
        setTimeout(() => { paused = false; tick(); }, PAUSE_BEFORE);
        return;
      }
      setTimeout(tick, DELETE_SPEED);
    }
  }

  // Start after a small delay so it feels intentional
  setTimeout(tick, 900);
})();

/* ===========================
   6. SCROLL REVEAL (Intersection Observer)
   =========================== */

function triggerReveal() {
  const elements = $$('.reveal');
  if (!elements.length) return;

  // Respect prefers-reduced-motion
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    elements.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // fire once
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach(el => observer.observe(el));
}

// Also call immediately for elements already in view
document.addEventListener('DOMContentLoaded', triggerReveal);

/* ===========================
   7. SKILL BAR ANIMATION
   =========================== */

(function initSkillBars() {
  const bars = $$('.skill-bar__fill');
  if (!bars.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const bar = entry.target;
        const width = bar.getAttribute('data-width') || '0';
        if (prefersReduced) {
          bar.style.width = width + '%';
        } else {
          // Slight delay makes it feel orchestrated
          setTimeout(() => { bar.style.width = width + '%'; }, 200);
        }
        observer.unobserve(bar);
      });
    },
    { threshold: 0.3 }
  );

  bars.forEach(bar => observer.observe(bar));
})();

/* ===========================
   8. COUNTER ANIMATION
   =========================== */

(function initCounters() {
  const counters = $$('.counter');
  if (!counters.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DURATION = 1800; // ms

  function animateCounter(el) {
    const target  = parseFloat(el.getAttribute('data-target') || '0');
    const decimal = parseInt(el.getAttribute('data-decimal')  || '0', 10);
    const start   = performance.now();

    if (prefersReduced) {
      el.textContent = decimal > 0 ? target.toFixed(decimal) : Math.round(target);
      return;
    }

    function step(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / DURATION, 1);
      // Ease-out cubic
      const eased    = 1 - Math.pow(1 - progress, 3);
      const value    = target * eased;

      el.textContent = decimal > 0
        ? value.toFixed(decimal)
        : Math.round(value).toString();

      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(el => observer.observe(el));
})();

/* ===========================
   9. EDUCATION CGPA RING
   =========================== */

(function initCgpaRing() {
  const circle = $('#cgpaCircle');
  const svg    = circle && circle.closest('svg');
  if (!circle || !svg) return;

  // Inject SVG gradient definition
  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  defs.innerHTML = `
    <linearGradient id="cgpaGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%"   stop-color="#4facfe"/>
      <stop offset="100%" stop-color="#00f2fe"/>
    </linearGradient>
  `;
  svg.prepend(defs);

  const circumference = 2 * Math.PI * 50; // r=50
  const cgpa = 8.3;
  const max  = 10;
  const targetOffset = circumference * (1 - cgpa / max);

  const observer = new IntersectionObserver(
    entries => {
      if (!entries[0].isIntersecting) return;
      circle.style.strokeDashoffset = targetOffset;
      observer.unobserve(entries[0].target);
    },
    { threshold: 0.5 }
  );

  observer.observe(circle.closest('.education__card') || svg);
})();

/* ===========================
   10. BACK TO TOP BUTTON
   =========================== */

(function initBackToTop() {
  const btn = $('#backToTop');
  if (!btn) return;

  function toggleVisibility() {
    if (window.scrollY > 400) {
      btn.hidden = false;
      // Force repaint to allow CSS opacity transition
      requestAnimationFrame(() => btn.style.opacity = '1');
    } else {
      btn.style.opacity = '0';
      // Hide after fade
      setTimeout(() => { if (window.scrollY <= 400) btn.hidden = true; }, 300);
    }
  }

  window.addEventListener('scroll', toggleVisibility, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ===========================
   11. CONTACT FORM
   =========================== */

(function initContactForm() {
  const form     = $('#contactForm');
  const statusEl = $('#formStatus');
  const submitBtn = $('#submitBtn');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name    = form.name.value.trim();
    const email   = form.email.value.trim();
    const message = form.message.value.trim();

    // Basic validation
    if (!name || !email || !message) {
      showStatus('Please fill in all fields.', 'error');
      return;
    }

    if (!isValidEmail(email)) {
      showStatus('Please enter a valid email address.', 'error');
      return;
    }

    // Simulate submission (replace with your actual API or mailto logic)
    setLoading(true);

    await sleep(1200); // Simulate network delay

    // Success simulation — wire up real endpoint here
    showStatus('✓ Message sent! I\'ll get back to you soon.', 'success');
    form.reset();
    setLoading(false);
  });

  function showStatus(msg, type) {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.className   = 'form-status ' + type;
    setTimeout(() => {
      statusEl.textContent = '';
      statusEl.className   = 'form-status';
    }, 5000);
  }

  function setLoading(state) {
    if (!submitBtn) return;
    submitBtn.disabled     = state;
    submitBtn.innerHTML    = state
      ? '<i class="fa-solid fa-circle-notch fa-spin" aria-hidden="true"></i> Sending…'
      : '<i class="fa-solid fa-paper-plane" aria-hidden="true"></i> Send Message';
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
})();

/* ===========================
   12. FOOTER YEAR
   =========================== */

(function initYear() {
  const el = $('#year');
  if (el) el.textContent = new Date().getFullYear();
})();

/* ===========================
   13. BUTTON RIPPLE EFFECT
   =========================== */

(function initRipple() {
  $$('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      // CSS handles the ripple via ::before + :active
      // This JS version adds a positioned ripple for more control
      const existing = this.querySelector('.ripple-wave');
      if (existing) existing.remove();

      const rect   = this.getBoundingClientRect();
      const size   = Math.max(rect.width, rect.height) * 2;
      const x      = e.clientX - rect.left - size / 2;
      const y      = e.clientY - rect.top  - size / 2;

      const wave = document.createElement('span');
      wave.classList.add('ripple-wave');
      wave.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.18);
        transform: scale(0);
        animation: ripple-anim 0.55s linear forwards;
        pointer-events: none;
        z-index: 10;
      `;

      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(wave);

      wave.addEventListener('animationend', () => wave.remove(), { once: true });
    });
  });

  // Inject ripple keyframes once
  if (!document.getElementById('rippleStyles')) {
    const style = document.createElement('style');
    style.id = 'rippleStyles';
    style.textContent = `
      @keyframes ripple-anim {
        to { transform: scale(1); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
})();

/* ===========================
   14. HERO PARALLAX (subtle)
   =========================== */

(function initParallax() {
  const shapes = $$('.shape');
  if (!shapes.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Only on desktop (pointer devices)
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  document.addEventListener('mousemove', e => {
    const mx = (e.clientX / window.innerWidth  - 0.5) * 2; // -1 to 1
    const my = (e.clientY / window.innerHeight - 0.5) * 2; // -1 to 1

    shapes.forEach((shape, i) => {
      const depth = (i + 1) * 6; // Different layers
      shape.style.transform = `translate(${mx * depth}px, ${my * depth}px)`;
    });
  });
})();

/* ===========================
   15. SECTION ENTRANCE STAGGER
   =========================== */

(function initStagger() {
  // Add stagger delay to sibling .reveal elements within grid/flex parents
  const parents = $$(
    '.skill-cards, .projects__grid, .achievements__grid, .about__content, .contact__info'
  );

  parents.forEach(parent => {
    const children = $$('.reveal, .glass-card', parent);
    children.forEach((child, i) => {
      child.style.transitionDelay = `${i * 0.08}s`;
    });
  });
})();

/* ===========================
   16. TECH TAG HOVER COLORS
   =========================== */

(function initTechTagColors() {
  // Map tag text to accent colors for a more polished look
  const colorMap = {
    'HTML':         '#e44d26',
    'CSS':          '#2965f1',
    'JavaScript':   '#f7df1e',
    'Python':       '#3776ab',
    'TensorFlow':   '#ff6f00',
    'Keras':        '#d00000',
    'Streamlit':    '#ff4b4b',
    'Supabase':     '#3ecf8e',
    'AWS':          '#ff9900',
    'Cloud Security': '#4facfe',
    'DevOps':       '#667eea',
  };

  $$('.tech-tag').forEach(tag => {
    const color = colorMap[tag.textContent.trim()];
    if (!color) return;

    tag.style.setProperty('--tag-clr', color);
    tag.addEventListener('mouseenter', () => {
      tag.style.background   = color + '18';
      tag.style.borderColor  = color + '55';
      tag.style.color        = color;
    });
    tag.addEventListener('mouseleave', () => {
      tag.style.background   = '';
      tag.style.borderColor  = '';
      tag.style.color        = '';
    });
  });
})();

/* ===========================
   17. KEYBOARD ACCESSIBILITY
   =========================== */

(function initKeyboardA11y() {
  // Project & achievement cards — enter/space to follow link
  $$('.project-card').forEach(card => {
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const link = card.querySelector('a');
        if (link) link.click();
      }
    });
  });

  $$('.achievement-card').forEach(card => {
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const link = card.querySelector('a');
        if (link) link.click();
      }
    });
  });
})();

/* ===========================
   18. PERFORMANCE — requestIdleCallback FALLBACK
   =========================== */

const rIC = window.requestIdleCallback || (cb => setTimeout(cb, 1));

// Defer non-critical setup
rIC(() => {
  // Pre-connect hints for Google Fonts (already in <head> but reinforce)
  ['https://fonts.googleapis.com', 'https://fonts.gstatic.com'].forEach(url => {
    const link = document.createElement('link');
    link.rel   = 'dns-prefetch';
    link.href  = url;
    document.head.appendChild(link);
  });
});