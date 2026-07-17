/* ===== LOADER ===== */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => loader.classList.add('hidden'), 1400);
});

/* ===== NAV SCROLL ===== */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

/* ===== MOBILE MENU ===== */
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose = document.getElementById('mobileClose');

burger.addEventListener('click', () => mobileMenu.classList.add('open'));
mobileClose.addEventListener('click', () => mobileMenu.classList.remove('open'));
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

/* ===== SCROLL REVEAL ===== */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revealObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
revealEls.forEach(el => revealObserver.observe(el));

/* ===== ACTIVE NAV LINK ===== */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(a => a.style.color = '');
        const active = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
        if (active) active.style.color = 'var(--white)';
      }
    });
  },
  { threshold: 0.5 }
);
sections.forEach(s => sectionObserver.observe(s));

/* ===== SMOOTH PARALLAX HERO ===== */
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero-content');
  if (hero && window.scrollY < window.innerHeight) {
    hero.style.transform = `translateY(${window.scrollY * 0.2}px)`;
    hero.style.opacity = 1 - window.scrollY / (window.innerHeight * 0.75);
  }
});

/* ===== COUNTER ANIMATION ===== */
const counters = document.querySelectorAll('.stat-num[data-target]');
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target;
        const target = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix || '';
        let current = 0;
        const step = Math.ceil(target / 40);
        const timer = setInterval(() => {
          current = Math.min(current + step, target);
          el.textContent = current + suffix;
          if (current >= target) clearInterval(timer);
        }, 40);
        counterObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.5 }
);
counters.forEach(c => counterObserver.observe(c));

/* ===== BACKGROUND MUSIC (local MP3) ===== */
var bgAudio = document.getElementById('bgAudio');
var bgMuted = true;

var ICON_MUTED = '<path d="M16.5 12A4.5 4.5 0 0014 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.796 8.796 0 0021 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06A8.99 8.99 0 0017.73 18l1.99 2L21 18.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>';
var ICON_ACTIVE = '<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0014 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>';

function updateMusicBtn() {
  var btn = document.getElementById('musicControl');
  var icon = document.getElementById('musicIcon');
  if (!btn || !icon) return;
  if (bgMuted) {
    btn.classList.remove('active');
    btn.setAttribute('title', 'Activar música');
    icon.innerHTML = ICON_MUTED;
  } else {
    btn.classList.add('active');
    btn.setAttribute('title', 'Silenciar música');
    icon.innerHTML = ICON_ACTIVE;
  }
}

/* Asigna src a los videos locales — solo codifica # que rompe la URL como fragmento */
document.querySelectorAll('video[data-localvideo]').forEach(function(v) {
  var name = v.getAttribute('data-localvideo').replace(/#/g, '%23');
  v.setAttribute('src', 'assets/' + name);
});

if (bgAudio) {
  bgAudio.volume = 0.45;
  /* Intenta reproducir con sonido; si el navegador lo bloquea, arranca silenciado
     y desactiva el mute en el primer clic del usuario */
  bgAudio.muted = false;
  bgAudio.play().catch(function() {
    bgAudio.muted = true;
    bgAudio.play().catch(function() {});
    bgMuted = true;
    updateMusicBtn();
    document.addEventListener('click', function unmute() {
      bgAudio.muted = false;
      bgAudio.volume = 0.45;
      if (bgAudio.paused) bgAudio.play().catch(function() {});
      bgMuted = false;
      updateMusicBtn();
      document.removeEventListener('click', unmute);
    });
  });
}

var musicBtn = document.getElementById('musicControl');
if (musicBtn) {
  musicBtn.addEventListener('click', function() {
    if (!bgAudio) return;
    if (bgMuted) {
      bgAudio.muted = false;
      bgAudio.volume = 0.45;
      if (bgAudio.paused) bgAudio.play().catch(function() {});
      bgMuted = false;
    } else {
      bgAudio.muted = true;
      bgMuted = true;
    }
    updateMusicBtn();
  });
}
