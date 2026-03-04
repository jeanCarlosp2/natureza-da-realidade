/* ══════════════════════════════════════════
   METAFLUX — MAIN.JS
══════════════════════════════════════════ */

// ── SVG GRADIENT FOR RING ──
document.head.insertAdjacentHTML('beforeend', `
  <svg width="0" height="0" style="position:absolute">
    <defs>
      <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#00d9ff"/>
        <stop offset="100%" stop-color="#7c3aed"/>
      </linearGradient>
    </defs>
  </svg>
`);

// ── NAVBAR SCROLL EFFECT ──
const navbar = document.getElementById('navbar');
const stickyBar = document.getElementById('stickyBar');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  if (scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  if (scrollY > 600) {
    stickyBar.classList.add('visible');
  } else {
    stickyBar.classList.remove('visible');
  }
}, { passive: true });

// ── MOBILE NAV TOGGLE ──
const navToggle = document.getElementById('navToggle');
navToggle.addEventListener('click', () => {
  navbar.classList.toggle('menu-open');
});

document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    navbar.classList.remove('menu-open');
  }
});

// ── SMOOTH SCROLL FOR ANCHOR LINKS ──
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    navbar.classList.remove('menu-open');
    const offset = 80;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ── INTERSECTION OBSERVER — REVEAL ──
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── COUNTER ANIMATION ──
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current).toLocaleString('pt-BR');
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));

// ── COUNTDOWN TIMER ──
function getEndTime() {
  const stored = sessionStorage.getItem('metaflux_end');
  if (stored) return parseInt(stored);
  const end = Date.now() + 20 * 60 * 1000; // 20 minutes
  sessionStorage.setItem('metaflux_end', end);
  return end;
}

const endTime = getEndTime();

function updateCountdown() {
  const remaining = Math.max(0, endTime - Date.now());
  const h = Math.floor(remaining / 3600000);
  const m = Math.floor((remaining % 3600000) / 60000);
  const s = Math.floor((remaining % 60000) / 1000);
  const fmt = `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  document.getElementById('countdown').textContent = fmt;
  const sb = document.getElementById('sbCountdown');
  if (sb) sb.textContent = fmt;
}
updateCountdown();
setInterval(updateCountdown, 1000);

// ── FAQ ACCORDION ──
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');

    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));

    if (!isOpen) item.classList.add('open');
  });
});

// ── TESTIMONIALS CAROUSEL ──
const track = document.getElementById('tcarouselTrack');
const cards = track ? Array.from(track.children) : [];
const dotsContainer = document.getElementById('tcDots');
const prevBtn = document.getElementById('tcPrev');
const nextBtn = document.getElementById('tcNext');

if (track && cards.length) {
  let current = 0;
  let perView = getPerView();
  let total = Math.ceil(cards.length / perView);
  let autoTimer;

  function getPerView() {
    return window.innerWidth < 768 ? 1 : window.innerWidth < 1100 ? 2 : 3;
  }

  function buildDots() {
    dotsContainer.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('button');
      dot.className = 'tc-dot' + (i === current ? ' active' : '');
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    }
  }

  function goTo(idx) {
    current = (idx + total) % total;
    const cardWidth = cards[0].offsetWidth + 24; // gap
    track.style.transform = `translateX(-${current * perView * cardWidth}px)`;
    buildDots();
    resetAuto();
  }

  function resetAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 4000);
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  window.addEventListener('resize', () => {
    const newPerView = getPerView();
    if (newPerView !== perView) {
      perView = newPerView;
      total = Math.ceil(cards.length / perView);
      current = 0;
      goTo(0);
    }
  });

  buildDots();
  resetAuto();

  // Touch/swipe support
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) goTo(diff > 0 ? current + 1 : current - 1);
  });
}

// ── PARALLAX BLOBS ──
document.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - .5) * 20;
  const y = (e.clientY / window.innerHeight - .5) * 20;

  document.querySelectorAll('.blob-1').forEach(b => {
    b.style.transform = `translate(${x * .5}px, ${y * .5}px)`;
  });
  document.querySelectorAll('.blob-2').forEach(b => {
    b.style.transform = `translate(${-x * .3}px, ${-y * .3}px)`;
  });
});

// ── HERO CHART BARS ANIMATION ──
const chartBars = document.querySelectorAll('.chart-bar');
const chartObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      chartBars.forEach((bar, i) => {
        setTimeout(() => {
          bar.style.opacity = '1';
        }, i * 100);
      });
      chartObserver.disconnect();
    }
  });
}, { threshold: 0.5 });
if (chartBars.length) chartObserver.observe(chartBars[0]);

// ── PRICING CARD HIGHLIGHT ON SCROLL ──
const pricingSection = document.getElementById('planos');
if (pricingSection) {
  const pricingObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.price-card').forEach((card, i) => {
          setTimeout(() => card.style.opacity = '1', i * 150);
        });
      }
    });
  }, { threshold: 0.2 });
  pricingObserver.observe(pricingSection);
}

// ── FLOATING BADGES RANDOM DELAY ──
document.querySelectorAll('.floating-badge').forEach((badge, i) => {
  badge.style.animationDelay = `${i * 0.8}s`;
});

// ── PHASE ITEMS STAGGER ──
const phaseObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      phaseObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.phase-item').forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(40px)';
  el.style.transition = `opacity .6s ${i * 0.15}s ease, transform .6s ${i * 0.15}s ease`;
  phaseObserver.observe(el);
});

// ── SCIENCE CARDS STAGGER ──
const scCardObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.sc-card').forEach((card, i) => {
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0) rotate(' + (i === 0 ? '-2deg' : i === 1 ? '3deg' : '-1deg') + ')';
        }, i * 200);
      });
      scCardObserver.disconnect();
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.sc-card').forEach((card, i) => {
  const rot = i === 0 ? '-2deg' : i === 1 ? '3deg' : '-1deg';
  card.style.opacity = '0';
  card.style.transform = `translateY(30px) rotate(${rot})`;
  card.style.transition = `opacity .5s ease, transform .5s ease`;
});

const scienceSection = document.querySelector('.science-section');
if (scienceSection) scCardObserver.observe(scienceSection);

// ── RESULT CARDS STAGGER ──
const rcObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.result-card').forEach((card, i) => {
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, i * 150);
      });
      rcObserver.disconnect();
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.result-card').forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(30px)';
  card.style.transition = 'opacity .6s ease, transform .6s ease';
});
const resultsGrid = document.querySelector('.results-grid');
if (resultsGrid) rcObserver.observe(resultsGrid);

// ── BUTTON RIPPLE EFFECT ──
document.querySelectorAll('.btn-primary, .btn-outline').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const rect = this.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    ripple.style.cssText = `
      position:absolute;
      width:${size}px;height:${size}px;
      left:${x}px;top:${y}px;
      border-radius:50%;
      background:rgba(255,255,255,.25);
      transform:scale(0);
      animation:rippleAnim .6s linear;
      pointer-events:none;
    `;
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

const rippleStyle = document.createElement('style');
rippleStyle.textContent = `@keyframes rippleAnim { to { transform: scale(2.5); opacity: 0; } }`;
document.head.appendChild(rippleStyle);

// ── SCROLL PROGRESS INDICATOR ──
const progressBar = document.createElement('div');
progressBar.style.cssText = `
  position:fixed;top:0;left:0;height:3px;
  background:linear-gradient(90deg,#00d9ff,#7c3aed);
  z-index:9999;width:0%;transition:width .1s;
  box-shadow:0 0 10px rgba(0,217,255,.5);
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const pct = (window.scrollY / scrollable) * 100;
  progressBar.style.width = pct + '%';
}, { passive: true });

// ── ACTIVE NAV LINK HIGHLIGHT ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === '#' + entry.target.id
          ? 'var(--c-primary)'
          : '';
      });
    }
  });
}, { threshold: 0.5 });

sections.forEach(s => navObserver.observe(s));

// ── TILT EFFECT ON CARDS ──
document.querySelectorAll('.price-card, .problem-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - .5;
    const y = (e.clientY - rect.top) / rect.height - .5;
    card.style.transform = `perspective(800px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform .4s ease';
  });
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'none';
  });
});

// ── LAZY LOAD IMAGES ──
if ('IntersectionObserver' in window) {
  const lazyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) img.src = img.dataset.src;
        lazyObserver.unobserve(img);
      }
    });
  });
  document.querySelectorAll('img[data-src]').forEach(img => lazyObserver.observe(img));
}

// ── INIT ──
console.log('%c MetaFlux 🔥', 'color:#00d9ff;font-size:24px;font-weight:900;');
console.log('%c Transformação real. Resultado permanente.', 'color:#7c3aed;font-size:14px;');
