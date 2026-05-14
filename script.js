/* =============================================
   APEX GYM — main.js
   All JavaScript interactivity
   ============================================= */

/* ──────────────────────────────────────────
   1. WELCOME MESSAGE / BUTTON INTERACTION
   ────────────────────────────────────────── */
const welcomeBtn = document.getElementById('welcomeMsg');
const welcomeBanner = document.getElementById('welcomeBanner');

if (welcomeBtn && welcomeBanner) {
  let clicked = false;

  welcomeBtn.addEventListener('click', function () {
    if (!clicked) {
      // Show banner
      welcomeBanner.style.display = 'block';
      welcomeBanner.innerHTML = '🔥 Welcome to APEX GYM — Your transformation starts NOW! Scroll down to explore.';

      // Change button text
      welcomeBtn.textContent = 'YOU\'RE IN. LET\'S GO ↓';
      clicked = true;

      // Smooth scroll to services after short delay
      setTimeout(function () {
        const services = document.getElementById('services');
        if (services) services.scrollIntoView({ behavior: 'smooth' });
      }, 1000);

      // Auto-hide banner after 5 seconds
      setTimeout(function () {
        welcomeBanner.style.transition = 'opacity 0.5s';
        welcomeBanner.style.opacity = '0';
        setTimeout(() => { welcomeBanner.style.display = 'none'; welcomeBanner.style.opacity = '1'; }, 500);
      }, 5000);

    } else {
      // Second click — scroll to contact
      window.location.href = 'contact.html';
    }
  });
}

/* ──────────────────────────────────────────
   2. DYNAMIC TEXT CHANGE (rotating words)
   ────────────────────────────────────────── */
const dynamicWord = document.getElementById('dynamicWord');

if (dynamicWord) {
  const words = ['STRONGER', 'FASTER', 'LEANER', 'UNSTOPPABLE', 'LIMITLESS', 'ELITE'];
  let index = 0;

  function rotateWord() {
    // Fade out
    dynamicWord.style.transition = 'opacity 0.3s, transform 0.3s';
    dynamicWord.style.opacity = '0';
    dynamicWord.style.transform = 'translateY(-10px)';

    setTimeout(function () {
      index = (index + 1) % words.length;
      dynamicWord.textContent = words[index];
      // Fade in
      dynamicWord.style.transform = 'translateY(10px)';
      setTimeout(function () {
        dynamicWord.style.opacity = '1';
        dynamicWord.style.transform = 'translateY(0)';
      }, 50);
    }, 300);
  }

  // Rotate every 2 seconds
  setInterval(rotateWord, 2000);
}

/* ──────────────────────────────────────────
   3a. DARK / LIGHT THEME TOGGLE
   ────────────────────────────────────────── */
const themeToggle = document.getElementById('themeToggle');

// Load saved theme
const savedTheme = localStorage.getItem('apexTheme');
if (savedTheme === 'light') {
  document.body.classList.add('light-mode');
  if (themeToggle) themeToggle.textContent = '🌙';
}

if (themeToggle) {
  themeToggle.addEventListener('click', function () {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    themeToggle.textContent = isLight ? '🌙' : '☀️';
    localStorage.setItem('apexTheme', isLight ? 'light' : 'dark');
  });
}

/* ──────────────────────────────────────────
   3b. SHOW / HIDE SCHEDULE SECTION
   ────────────────────────────────────────── */
const scheduleToggleBtn = document.getElementById('scheduleToggleBtn');
const scheduleSection = document.getElementById('scheduleBody');

if (scheduleToggleBtn && scheduleSection) {
  scheduleToggleBtn.addEventListener('click', function () {
    const isHidden = scheduleSection.style.display === 'none';
    scheduleSection.style.display = isHidden ? 'table-row-group' : 'none';
    scheduleToggleBtn.textContent = isHidden ? '▲ HIDE SCHEDULE' : '▼ VIEW FULL SCHEDULE';
  });
}

/* ──────────────────────────────────────────
   3c. PLAN SELECTION ALERT
   ────────────────────────────────────────── */
function selectPlan(planName) {
  const messages = {
    'Starter': '💪 Great choice! The Starter plan gets you access to all machines. Redirecting to signup...',
    'Elite': '🔥 ELITE — the most popular pick! Full access + classes. Redirecting...',
    'Pro': '👑 PRO ATHLETE mode unlocked! All features included. Our team will contact you shortly.'
  };
  const msg = messages[planName] || 'Plan selected!';

  // Custom styled alert using a div overlay
  showAlert(msg);
}

function showAlert(message) {
  let overlay = document.getElementById('alertOverlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'alertOverlay';
    overlay.style.cssText = `
      position: fixed; inset: 0; background: rgba(0,0,0,0.7);
      display: flex; align-items: center; justify-content: center;
      z-index: 9999; backdrop-filter: blur(4px);
    `;
    overlay.innerHTML = `
      <div style="
        background: #141414; border: 1px solid #e8ff00;
        padding: 2.5rem; max-width: 440px; width: 90%; text-align: center;
        clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px));
      ">
        <p id="alertMsg" style="font-family:'Barlow',sans-serif; color:#fff; font-size:1rem; margin-bottom:1.5rem; line-height:1.6;"></p>
        <button onclick="document.getElementById('alertOverlay').remove()" style="
          background: #e8ff00; color: #000; border: none;
          font-family: 'Barlow Condensed', sans-serif; font-size: 0.85rem;
          letter-spacing: 3px; text-transform: uppercase; padding: 0.75rem 2rem;
          cursor: pointer; font-weight: 700;
        ">GOT IT</button>
      </div>
    `;
    document.body.appendChild(overlay);
  }
  document.getElementById('alertMsg').textContent = message;
  overlay.style.display = 'flex';
}

/* ──────────────────────────────────────────
   CONTACT FORM SUBMISSION (JS validation)
   ────────────────────────────────────────── */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Simple validation
    if (!name || !email || !message) {
      showAlert('Please fill in all required fields!');
      return;
    }

    if (!email.includes('@')) {
      showAlert('Please enter a valid email address.');
      return;
    }

    // Simulate form submission
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    submitBtn.textContent = 'SENDING...';
    submitBtn.disabled = true;

    setTimeout(function () {
      contactForm.reset();
      submitBtn.textContent = 'SEND MESSAGE';
      submitBtn.disabled = false;

      if (formSuccess) {
        formSuccess.style.display = 'block';
        formSuccess.textContent = '✓ Message sent! We\'ll contact you within 24 hours.';
        setTimeout(() => { formSuccess.style.display = 'none'; }, 5000);
      }
    }, 1500);
  });
}

/* ──────────────────────────────────────────
   SCROLL REVEAL ANIMATION
   ────────────────────────────────────────── */
function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal');
  reveals.forEach(function (el) {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // run on load

/* ──────────────────────────────────────────
   ACTIVE NAV LINK (highlight current page)
   ────────────────────────────────────────── */
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link').forEach(function (link) {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

/* ──────────────────────────────────────────
   ANIMATED COUNTER (stats on home page)
   ────────────────────────────────────────── */
function animateCounters() {
  document.querySelectorAll('.stat-num[data-target]').forEach(function (el) {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 1500;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(function () {
      current += step;
      if (current >= target) {
        el.textContent = target + (el.getAttribute('data-suffix') || '');
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current) + (el.getAttribute('data-suffix') || '');
      }
    }, 16);
  });
}

// Trigger counters when hero stats are visible
const statsObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      animateCounters();
      statsObserver.disconnect();
    }
  });
});

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);
