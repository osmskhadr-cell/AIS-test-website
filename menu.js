/* ═══════════════════════════════════════════
   BIBOS — Menu Page JS
═══════════════════════════════════════════ */

/* ── Mobile menu ─────────────────────────── */
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

function closeMobile() {
  burger.classList.remove('open');
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}

/* ── Category nav active state on scroll ─── */
(function initCatNav() {
  const sections = document.querySelectorAll('.menu-section[id]');
  const links = document.querySelectorAll('.cat-nav__link');
  const catNav = document.getElementById('catNav');

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.cat-nav__link[href="#${e.target.id}"]`);
        if (active) {
          active.classList.add('active');
          active.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
      }
    });
  }, {
    rootMargin: `-${80 + 56}px 0px -50% 0px`,
    threshold: 0
  });

  sections.forEach(s => io.observe(s));

  /* Smooth-scroll category links */
  links.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      const offset = 80 + catNav.offsetHeight + 16;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* ── Scroll reveal ───────────────────────── */
(function initReveal() {
  document.querySelectorAll('.menu-section').forEach(s => s.classList.add('reveal'));

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.05 });

  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
})();
