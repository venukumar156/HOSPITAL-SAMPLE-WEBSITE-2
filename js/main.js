/* ==========================================================
   CuraCare Clinic - Main JavaScript
   Vanilla JS: navigation, reveal animations, form validation
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileMenu();
  initActiveLink();
  initRevealOnScroll();
  initContactForms();
  initYear();
});

/* ---------- Sticky header shadow ---------- */
function initHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
  };

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ---------- Mobile menu toggle ---------- */
function initMobileMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close the menu after choosing a link on mobile
  links.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ---------- Highlight the current page in navigation ---------- */
function initActiveLink() {
  const current = window.location.pathname.split('/').pop() || 'index.html';
  const page = current === '' ? 'index.html' : current;

  document.querySelectorAll('.nav-links a').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === page) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });
}

/* ---------- Scroll reveal animation ---------- */
function initRevealOnScroll() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  items.forEach((el, index) => {
    el.style.transitionDelay = `${(index % 4) * 0.08}s`;
    observer.observe(el);
  });
}

/* ---------- Footer year ---------- */
function initYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}

/* ---------- Form validation (appointment & contact) ---------- */
function initContactForms() {
  const forms = document.querySelectorAll('form[data-validate]');
  forms.forEach((form) => {
    form.setAttribute('novalidate', 'novalidate');

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const isValid = validateForm(form);
      const success = form.parentElement.querySelector('.form-success');

      if (isValid) {
        form.reset();
        if (success) {
          success.classList.add('show');
          success.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setTimeout(() => success.classList.remove('show'), 9000);
        }
      } else {
        const firstInvalid = form.querySelector('.form-group.invalid input, .form-group.invalid select, .form-group.invalid textarea');
        if (firstInvalid) firstInvalid.focus();
      }
    });

    // Clear error state as the user corrects a field
    form.querySelectorAll('input, select, textarea').forEach((field) => {
      field.addEventListener('input', () => validateField(field));
      field.addEventListener('change', () => validateField(field));
    });
  });
}

function validateForm(form) {
  let valid = true;
  form.querySelectorAll('[data-rule]').forEach((field) => {
    if (!validateField(field)) valid = false;
  });
  return valid;
}

function validateField(field) {
  const group = field.closest('.form-group');
  if (!group || !field.hasAttribute('data-rule')) return true;

  const rules = field.getAttribute('data-rule').split('|');
  const value = field.value.trim();
  let message = '';

  for (const rule of rules) {
    if (rule === 'required' && value === '') {
      message = 'This field is required.';
      break;
    }
    if (rule === 'email' && value !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      message = 'Please enter a valid email address.';
      break;
    }
    if (rule === 'phone' && value !== '' && !/^\+?[0-9\s\-()]{7,15}$/.test(value)) {
      message = 'Please enter a valid phone number.';
      break;
    }
    if (rule === 'date' && value !== '') {
      const selected = new Date(value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) {
        message = 'Please choose today or a future date.';
        break;
      }
    }
    if (rule === 'min10' && value !== '' && value.length < 10) {
      message = 'Please write at least 10 characters.';
      break;
    }
  }

  const errorEl = group.querySelector('.error-msg');
  if (message) {
    group.classList.add('invalid');
    if (errorEl) errorEl.textContent = message;
    return false;
  }

  group.classList.remove('invalid');
  if (errorEl) errorEl.textContent = '';
  return true;
}
