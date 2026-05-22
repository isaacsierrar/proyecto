/* ============================================
   NUOVA VITA – app.js
   Toda la lógica interactiva de la página
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── 0. HAMBURGER MENU ────────────────────────────────────────
  const hamburger = document.getElementById('nav-hamburger');
  const navLinks  = document.querySelector('.nav-links');

  function closeMenu() {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('open');
      navLinks.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (e) => {
      if (navLinks.classList.contains('open') && !navbar.contains(e.target)) {
        closeMenu();
      }
    });
  }

  // ── 1. CUSTOM CURSOR ─────────────────────────────────────────
  const cursor = document.getElementById('cursor');

  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top  = e.clientY + 'px';
  });

  const hoverTargets = document.querySelectorAll('a, button, .product-card, .contact-card, .use-item');
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('big'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('big'));
  });

  // ── 2. PROGRESS BAR ──────────────────────────────────────────
  const progressBar = document.getElementById('progress-bar');

  window.addEventListener('scroll', updateProgress);

  function updateProgress() {
    const scrolled  = window.scrollY;
    const maxScroll = document.body.scrollHeight - window.innerHeight;
    const pct = (scrolled / maxScroll) * 100;
    progressBar.style.width = pct + '%';
  }

  // ── 3. NAVBAR SHRINK ON SCROLL ───────────────────────────────
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  // ── 4. BACK TO TOP BUTTON ────────────────────────────────────
  const backTop = document.getElementById('back-top');

  window.addEventListener('scroll', () => {
    backTop.classList.toggle('visible', window.scrollY > 400);
  });

  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ── 5. SCROLL REVEAL ANIMATIONS ──────────────────────────────
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal, .reveal-l, .reveal-r').forEach(el => {
    revealObserver.observe(el);
  });

  // ── 6. PRODUCT FILTER TABS ───────────────────────────────────
  const filterTabs  = document.querySelectorAll('.filter-tab');
  const productCards = document.querySelectorAll('.product-card');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Update active tab
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;

      // Show/hide cards with animation
      productCards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;

        if (match) {
          card.classList.remove('hidden');
          // Re-trigger reveal animation
          card.classList.remove('visible');
          setTimeout(() => card.classList.add('visible'), 50);
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // ── 7. PRODUCT MODAL ─────────────────────────────────────────
  const modalOverlay = document.getElementById('modal-overlay');
  const modalClose   = document.getElementById('modal-close');
  const modalIcon    = document.getElementById('modal-icon');
  const modalTitle   = document.getElementById('modal-title');
  const modalDesc    = document.getElementById('modal-desc');
  const modalTags    = document.getElementById('modal-tags');

  productCards.forEach(card => {
    card.addEventListener('click', () => {
      const idx  = parseInt(card.dataset.idx, 10);
      const data = DB.products[idx];
      if (!data) return;

      // Populate modal
      modalIcon.textContent  = data.icon;
      modalTitle.textContent = data.name;
      modalDesc.innerHTML    = data.desc + `<br><br><strong>Vida útil:</strong> ${data.shelf}`;
      modalTags.innerHTML    = data.tags
        .map(t => `<span class="tag">${t}</span>`)
        .join('');

      openModal();
    });
  });

  modalClose.addEventListener('click', closeModal);

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  function openModal() {
    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  // ── 8. SMOOTH SCROLL FOR NAV LINKS ───────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ── 9. HERO JAR PARALLAX ─────────────────────────────────────
  const heroJar = document.querySelector('.hero-jar');

  if (heroJar) {
    window.addEventListener('scroll', () => {
      const offset = window.scrollY * 0.15;
      heroJar.style.transform = `translateY(calc(-50% + ${offset}px))`;
    });
  }

  // Fix: hero-visual uses absolute positioning, so apply on the visual
  const heroVisual = document.querySelector('.hero-visual');
  if (heroVisual) {
    window.addEventListener('scroll', () => {
      const offset = window.scrollY * 0.1;
      heroVisual.style.transform = `translateY(calc(-50% + ${offset}px))`;
    });
  }

  // ── 10. ANIMATE COUNTER (año fundación) ──────────────────────
  const statEl = document.querySelector('.historia-stat strong');
  if (statEl) {
    const target = parseInt(statEl.textContent, 10);
    let started  = false;

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !started) {
          started = true;
          animateCounter(statEl, 2010, target, 1200);
        }
      });
    }, { threshold: 0.5 });

    counterObserver.observe(statEl);
  }

  function animateCounter(el, from, to, duration) {
    const start     = performance.now();
    const range     = to - from;

    function step(timestamp) {
      const elapsed  = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = easeOutCubic(progress);
      el.textContent = Math.round(from + range * eased);
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  // ── INIT COMPLETE ─────────────────────────────────────────────
  console.log(' Nuova Vita – App iniciada correctamente');
});
