'use strict';

/* ── NAV scroll shadow ── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 48);
}, { passive: true });

/* ── Mobile hamburger ── */
const hamburger = document.getElementById('hamburger');
const navMobile = document.getElementById('navMobile');
hamburger.addEventListener('click', () => {
  const open = navMobile.classList.toggle('open');
  hamburger.classList.toggle('open', open);
  hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
navMobile.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navMobile.classList.remove('open');
    hamburger.classList.remove('open');
  });
});

/* ── Scroll to booking & pre-fill service ── */
function scrollToBooking(e, service) {
  if (e) e.preventDefault();
  const section = document.getElementById('booking');
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
    if (service) {
      setTimeout(() => {
        const sel = document.getElementById('serviceSelect');
        if (sel) sel.value = service;
      }, 450);
    }
  }
}
window.scrollToBooking = scrollToBooking;

/* ── Booking form submit → WhatsApp ── */
function submitBooking(e) {
  e.preventDefault();
  const name    = document.getElementById('nameInput').value.trim();
  const phone   = document.getElementById('phoneInput').value.trim();
  const service = document.getElementById('serviceSelect').value;
  const date    = document.getElementById('dateInput').value;
  const time    = document.getElementById('timeSelect').value;
  const errorEl = document.getElementById('formError');

  // Validate
  if (!name || !phone || !service || !date || !time) {
    const isAr = document.documentElement.dir === 'rtl';
    errorEl.textContent = isAr
      ? 'يرجى تعبئة جميع الحقول المطلوبة.'
      : 'Please fill in all fields before submitting.';
    errorEl.style.display = 'block';
    return;
  }
  errorEl.style.display = 'none';

  // Format date nicely
  const dateObj = new Date(date + 'T00:00:00');
  const formattedDate = dateObj.toLocaleDateString('en-GB', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  const msg = [
    'Hello Cinderella Beauty Center! 🌸',
    '',
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Service: ${service}`,
    `Date: ${formattedDate}`,
    `Time: ${time}`,
    '',
    'Please confirm my appointment. Thank you!'
  ].join('\n');

  window.open('https://wa.me/97433994471?text=' + encodeURIComponent(msg), '_blank');
}
window.submitBooking = submitBooking;

/* ── Language toggle ── */
function setLang(lang) {
  const html  = document.documentElement;
  const isAr  = lang === 'ar';

  html.dir  = isAr ? 'rtl' : 'ltr';
  html.lang = lang;

  // Swap text on all translatable elements
  document.querySelectorAll('[data-en]').forEach(el => {
    const text = isAr ? el.dataset.ar : el.dataset.en;
    if (!text) return;
    // Use | as line-break delimiter
    el.innerHTML = text.replace(/\|/g, '<br>');
  });

  // Swap option text inside selects
  document.querySelectorAll('option[data-en]').forEach(opt => {
    opt.textContent = isAr ? (opt.dataset.ar || opt.dataset.en) : opt.dataset.en;
  });

  // Swap input placeholders
  document.querySelectorAll('[data-placeholder-en]').forEach(inp => {
    inp.placeholder = isAr
      ? (inp.dataset.placeholderAr || inp.dataset.placeholderEn)
      : inp.dataset.placeholderEn;
  });

  // Update toggle button active state
  document.getElementById('langEn').classList.toggle('active', !isAr);
  document.getElementById('langAr').classList.toggle('active', isAr);

  localStorage.setItem('cinderella-lang', lang);
}
window.setLang = setLang;

/* ── Restore saved language on load ── */
const savedLang = localStorage.getItem('cinderella-lang');
if (savedLang === 'ar') setLang('ar');

/* ── Set today as min date for booking ── */
const dateInput = document.getElementById('dateInput');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.min = today;
}

/* ── Fade-in on scroll ── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(
  '.hero-text, .about-text, .portfolio-header, .strip-label, .services-title, .hours-text, .booking-panel, .contact-info'
).forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

/* ── Animated Location Map Card ── */
(function () {
  const scene = document.getElementById('locScene');
  const card  = document.getElementById('locCard');
  const hint  = document.getElementById('locHint');
  if (!scene || !card) return;

  let expanded = false;

  scene.addEventListener('mousemove', function (e) {
    if (expanded) return;
    const r  = card.getBoundingClientRect();
    const dx = (e.clientX - r.left - r.width  / 2) / (r.width  / 2);
    const dy = (e.clientY - r.top  - r.height / 2) / (r.height / 2);
    card.style.transform = 'perspective(1000px) rotateX(' + (-dy * 7) + 'deg) rotateY(' + (dx * 7) + 'deg)';
  }, { passive: true });

  scene.addEventListener('mouseleave', function () {
    if (!expanded) {
      card.style.transition = 'transform .4s ease, width .52s cubic-bezier(.34,1.1,.64,1), height .52s cubic-bezier(.34,1.1,.64,1), border-radius .38s ease, box-shadow .25s ease';
      card.style.transform  = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    }
  });

  scene.addEventListener('mouseenter', function () {
    card.style.transition = 'width .52s cubic-bezier(.34,1.1,.64,1), height .52s cubic-bezier(.34,1.1,.64,1), border-radius .38s ease, box-shadow .25s ease';
  });

  window.toggleMapCard = function () {
    expanded = !expanded;
    card.classList.toggle('expanded', expanded);
    scene.classList.toggle('expanded-scene', expanded);
    if (hint) hint.classList.toggle('hidden', expanded);
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
  };
}());

const style = document.createElement('style');
style.textContent = `
  .fade-in { opacity: 0; transform: translateY(28px); transition: opacity .7s ease, transform .7s ease; }
  .fade-in.visible { opacity: 1; transform: none; }
`;
document.head.appendChild(style);
