/* =====================================================
   script.js – Portfolio interactions & animations
===================================================== */

// ── 1. NAVBAR: scrolled state & mobile toggle ─────────
const header    = document.getElementById('header');
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
  backToTop.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  navToggle.classList.toggle('open');
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
  });
});

// ── 2. BACK TO TOP ───────────────────────────────────
const backToTop = document.getElementById('backToTop');
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── 3. REVEAL ON SCROLL (IntersectionObserver) ───────
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal').forEach((el, i) => {
  // Stagger sibling reveals
  const parent = el.parentElement;
  const siblings = parent.querySelectorAll('.reveal');
  const idx = Array.from(siblings).indexOf(el);
  el.style.transitionDelay = `${idx * 0.1}s`;
  revealObserver.observe(el);
});

// ── 4. SKILL BAR ANIMATION ───────────────────────────
const barObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
          const target = bar.getAttribute('data-width');
          bar.style.width = target + '%';
        });
        barObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);

document.querySelectorAll('.skill-group').forEach(g => barObserver.observe(g));

// ── 5. TYPING EFFECT  ─────────────────────────────────
const roles = [
  'Sinh viên Công nghệ Phần mềm',
  'Frontend Developer',
  'Web Enthusiast',
  'Backend Learner',
];

let roleIdx  = 0;
let charIdx  = 0;
let deleting = false;
const typedEl = document.getElementById('typedRole');

function typeLoop() {
  if (!typedEl) return;
  const currentRole = roles[roleIdx];

  if (!deleting) {
    // typing
    typedEl.textContent = currentRole.slice(0, charIdx + 1);
    charIdx++;
    if (charIdx === currentRole.length) {
      // pause then start deleting
      setTimeout(() => { deleting = true; typeLoop(); }, 1800);
      return;
    }
    setTimeout(typeLoop, 65);
  } else {
    // deleting
    typedEl.textContent = currentRole.slice(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      deleting = false;
      roleIdx  = (roleIdx + 1) % roles.length;
      setTimeout(typeLoop, 400);
      return;
    }
    setTimeout(typeLoop, 35);
  }
}
typeLoop();

// ── 6. ACTIVE NAV LINK ON SCROLL ─────────────────────
const sections = document.querySelectorAll('section[id]');
const links    = document.querySelectorAll('.nav-links a[href^="#"]');

const activeLinkObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${entry.target.id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  },
  { threshold: 0.45 }
);
sections.forEach(s => activeLinkObserver.observe(s));

// ── 7. HERO PHOTO FALLBACK ───────────────────────────
const heroPhoto = document.getElementById('heroPhoto');
if (heroPhoto) {
  heroPhoto.addEventListener('error', () => {
    // Replace broken image with a stylish initials avatar
    heroPhoto.style.display = 'none';
    const wrap = heroPhoto.parentElement;
    const placeholder = document.createElement('div');
    placeholder.style.cssText = `
      width:100%; height:100%; border-radius:24px;
      background: linear-gradient(135deg,#ede5d0 0%,#f0e0c5 100%);
      display:flex; align-items:center; justify-content:center;
      font-family:'Playfair Display',serif; font-size:5rem;
      font-weight:700; color:#b5844a; letter-spacing:-.02em;
    `;
    placeholder.textContent = 'HT';
    wrap.insertBefore(placeholder, heroPhoto);
  });
}

// ── 8. SMOOTH-SCROLL ALL ANCHORS ────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const id = anchor.getAttribute('href');
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      const navH = document.getElementById('header').offsetHeight;
      const top  = target.getBoundingClientRect().top + window.scrollY - navH - 16;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ── 9. PROJECT CARD TILT (subtle parallax) ───────────
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 4}deg) rotateX(${-y * 3}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});
