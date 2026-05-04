/* =====================
   RENOVA — Main JS v2
   ===================== */

// Custom cursor (desktop only)
if (window.matchMedia('(hover: hover)').matches) {
  const dot  = document.createElement('div');
  const ring = document.createElement('div');
  dot.className  = 'cursor-dot';
  ring.className = 'cursor-ring';
  document.body.appendChild(dot);
  document.body.appendChild(ring);

  let mx = -100, my = -100;
  let rx = -100, ry = -100;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  (function animateRing() {
    rx += (mx - rx) * 0.11;
    ry += (my - ry) * 0.11;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animateRing);
  })();

  document.addEventListener('mouseleave', () => {
    dot.style.opacity  = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity  = '1';
    ring.style.opacity = '1';
  });
}

// Nav scroll effect
const nav = document.querySelector('nav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

// Fade-up on scroll
const fadeEls = document.querySelectorAll('.fade-up');
if (fadeEls.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  fadeEls.forEach(el => observer.observe(el));
}

// Animated number counters
function animateCounter(el, target, suffix, duration) {
  let startTime = null;
  const step = (timestamp) => {
    if (!startTime) startTime = timestamp;
    const elapsed  = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 4);
    const current  = Math.round(eased * target);
    el.textContent = current + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const counterEls = document.querySelectorAll('[data-count]');
if (counterEls.length) {
  const cObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const target   = parseInt(e.target.dataset.count);
        const suffix   = e.target.dataset.suffix || '';
        const duration = parseInt(e.target.dataset.duration) || 1800;
        animateCounter(e.target, target, suffix, duration);
        cObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  counterEls.forEach(el => cObserver.observe(el));
}

// Mobile nav toggle
const hamburger = document.querySelector('.hamburger');
const navLinks  = document.querySelector('.nav-links');

function openMobileNav() {
  hamburger.classList.add('open');
  navLinks.classList.add('mobile-open');
}

function closeMobileNav() {
  hamburger.classList.remove('open');
  navLinks.classList.remove('mobile-open');
}

if (hamburger && navLinks) {
  hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    hamburger.classList.contains('open') ? closeMobileNav() : openMobileNav();
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (hamburger.classList.contains('open')) closeMobileNav();
    });
  });

  document.addEventListener('click', (e) => {
    if (hamburger.classList.contains('open') &&
        !hamburger.contains(e.target) &&
        !navLinks.contains(e.target)) {
      closeMobileNav();
    }
  });
}

// Contact form — builds a mailto link with all field data
const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');

    const get = (name) => (form.querySelector(`[name="${name}"]`)?.value || '').trim();
    const firstName = get('first_name');
    const lastName  = get('last_name');
    const company   = get('company');
    const email     = get('email');
    const phone     = get('phone');
    const service   = get('service');
    const location  = get('location');
    const details   = get('details');

    const subject =
      `Quote Request — ${service || 'General Inquiry'} — ${firstName} ${lastName}`;
    const body =
      `Name: ${firstName} ${lastName}\n` +
      `Company: ${company}\n` +
      `Email: ${email}\n` +
      `Phone: ${phone}\n` +
      `Service: ${service}\n` +
      `Location: ${location}\n\n` +
      `Project Details:\n${details}`;

    window.location.href =
      `mailto:samrenovamgmt@outlook.com` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    const orig = btn.textContent;
    btn.textContent         = 'Opening your email client ✓';
    btn.style.background    = '#00E676';
    btn.style.pointerEvents = 'none';
    setTimeout(() => {
      btn.textContent         = orig;
      btn.style.background    = '';
      btn.style.pointerEvents = '';
      form.reset();
    }, 4000);
  });
}
