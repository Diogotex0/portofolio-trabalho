/* =============================================
   TEX LAB — Main JavaScript
   ============================================= */

/* ---- NAVBAR SCROLL ---- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

/* ---- MOBILE MENU ---- */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const menuClose  = document.getElementById('menuClose');

hamburger.addEventListener('click', () => mobileMenu.classList.add('open'));
menuClose.addEventListener('click', () => mobileMenu.classList.remove('open'));

function closeMobileMenu() { mobileMenu.classList.remove('open'); }

/* ---- SCROLL ANIMATIONS (Intersection Observer) ---- */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-up, .fade-left, .fade-right').forEach(el => {
  observer.observe(el);
});

/* ---- COUNTER ANIMATION ---- */
function animateCounter(el, target, duration = 1400) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { el.textContent = target; clearInterval(timer); return; }
    el.textContent = Math.floor(start);
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.count').forEach(el => {
        animateCounter(el, parseInt(el.dataset.target));
      });
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

const statsBar = document.querySelector('.stats-bar');
if (statsBar) counterObserver.observe(statsBar);

/* ---- SMOOTH ANCHOR SCROLL ---- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

/* ---- OPEN DEMO ---- */
function openDemo(nicho) {
  window.open(`demos/${nicho}/index.html`, '_blank');
}

/* ---- INSPIRAÇÃO WHATSAPP ---- */
function inspiracaoWhats(nicho) {
  const msg = encodeURIComponent(`Olá! Vi o conceito visual de "${nicho}" no site da Tex Lab e adorei! Gostaria de criar algo parecido para minha empresa.`);
  window.open(`https://wa.me/67984390638?text=${msg}`, '_blank');
}

/* ---- PARALLAX SUAVE NO HERO ---- */
window.addEventListener('scroll', () => {
  const orb1 = document.querySelector('.hero-orb-1');
  const orb2 = document.querySelector('.hero-orb-2');
  if (!orb1) return;
  const y = window.scrollY * 0.2;
  orb1.style.transform = `translateY(${y}px)`;
  orb2.style.transform = `translateY(${-y * 0.5}px)`;
}, { passive: true });

/* ---- VITRINE CARD HOVER GLOW ---- */
document.querySelectorAll('.vitrine-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top)  / rect.height) * 100;
    card.style.setProperty('--mx', `${x}%`);
    card.style.setProperty('--my', `${y}%`);
  });
});
