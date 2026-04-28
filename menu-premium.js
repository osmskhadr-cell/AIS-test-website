/* ═══════════════════════════════════════════
   BIBOS — Premium Dark Menu JS
═══════════════════════════════════════════ */

/* ── MENU DATA ───────────────────────────── */
const MENU = [
  {
    id: 'sec-pasta', icon: '🍕',
    title: 'Pasta & Pizza',
    sub: 'From Roman classics to BIBOS originals',
    subs: [{ label: null, items: [
      { n: 'Arabiata',           p: 149.95 },
      { n: 'Bolognese',          p: 199.95 },
      { n: 'Chilli Boss',        p: 239.95, b: 'spicy' },
      { n: 'Negresco',           p: 219.95 },
      { n: "Alfredo Bibo's",     p: 229.95, b: 'sig' },
      { n: 'Pink Strips',        p: 329.95 },
      { n: 'Shrimp Pasta',       p: 319.95 },
      { n: 'Miami',              p: 249.95 },
      { n: 'Crispy Mac Cheetos', p: 249.95, b: 'pop' },
      { n: 'Margherita',         p: 199.95 },
      { n: 'Vegetarian',         p: 209.95 },
      { n: 'Mix Cheese',         p: 229.95 },
      { n: 'Steak Ranch',        p: 259.95 },
      { n: 'Pepperoni',          p: 229.95 },
      { n: 'Chicken BBQ',        p: 229.95 },
      { n: 'Chicken Ranch',      p: 229.95 },
      { n: 'Super Supreme',      p: 249.95, b: 'pop' },
      { n: 'Seafood Pasta',      p: 289.95 },
      { n: 'Shrimp Pizza',       p: 289.95 },
      { n: 'Tuna',               p: 219.95 },
      { n: 'Hot Dog Pizza',      p: 219.95 },
      { n: "Bibo's Pizza",       p: 269.95, b: 'sig' },
    ]}]
  },
  {
    id: 'sec-mains', icon: '🥩',
    title: 'Main Courses',
    sub: 'Premium cuts & chef-crafted plates',
    subs: [
      { label: 'Beef & Grill', items: [
        { n: 'Beef Fillet',     p: 599.95, b: 'premium' },
        { n: 'Emansh Defoe',    p: 399.95 },
        { n: 'Beef Teriyaki',   p: 399.95 },
        { n: 'Meat Lovers',     p: 399.95, b: 'pop' },
        { n: 'Refor Meat',      p: 399.95 },
        { n: 'Rib Eye Steak',   p: 399.95, b: 'premium' },
        { n: 'Shanghai Meat',   p: 399.95 },
        { n: 'Waraqa Lahumih',  p: 399.95 },
        { n: 'Curry Meat',      p: 399.95 },
        { n: 'Fajita Meat',     p: 399.95 },
        { n: 'Mix Grill',       p: 399.95, b: 'pop' },
        { n: 'Mesahhab',        p: 299.95 },
      ]},
      { label: 'Chicken', items: [
        { n: 'Fajita Chicken',     p: 399.95 },
        { n: 'Chicken Grill',      p: 299.95 },
        { n: 'Mix Cheese Chicken', p: 339.95 },
        { n: 'Chicken Country',    p: 349.95 },
        { n: 'Chicken Curry',      p: 339.95 },
        { n: 'Chicken Colorado',   p: 349.95 },
        { n: 'Double Deep Fried',  p: 339.95 },
        { n: 'Chicken Parmesan',   p: 339.99, b: 'pop' },
        { n: 'Teriyaki Chicken',   p: 349.95 },
        { n: 'Shanghai Chicken',   p: 349.95 },
      ]}
    ]
  },
  {
    id: 'sec-burgers', icon: '🍔',
    title: 'Burgers',
    sub: 'Hand-pressed, perfectly stacked',
    subs: [{ label: null, items: [
      { n: 'Burger Classic',      p: 199.95 },
      { n: 'Burger Half Pounder', p: 249.95, b: 'pop' },
      { n: 'Burger Hickory',      p: 249.95 },
      { n: 'Fried Chicken Burger',p: 199.95 },
      { n: 'Grilled Burger',      p: 199.95 },
      { n: 'Mega Burger',         p: 199.95 },
      { n: 'Big Tasty Burger',    p: 199.99, b: 'pop' },
      { n: 'Mix Burger',          p: 209.99 },
    ]}]
  },
  {
    id: 'sec-breakfast', icon: '🥗',
    title: 'Breakfast & Sandwiches',
    sub: 'Start your day the BIBOS way — anytime',
    subs: [
      { label: 'Breakfast', items: [
        { n: 'Continental',       p: 99.95 },
        { n: 'East Breakfast',    p: 129.95 },
        { n: 'Omelet',            p: 79.95 },
        { n: 'Omelet Toast',      p: 109.95 },
        { n: 'Cheese Omelet',     p: 119.95 },
        { n: 'Garden Melt',       p: 99.95 },
        { n: '1/4 Fater',         p: 99.95 },
        { n: "Bibo's Breakfast",  p: 189.95, b: 'sig' },
        { n: 'Sausage',           p: 179.95 },
        { n: 'Hot Dog Mexican',   p: 189.95 },
        { n: 'Emanih Steak Grill',p: 249.95 },
      ]},
      { label: 'Sandwiches', items: [
        { n: 'Club Sandwich',       p: 129.95, b: 'pop' },
        { n: 'Croque Monsieur',     p: 129.95 },
        { n: 'Mix Cheese Sandwich', p: 169.95 },
        { n: 'Smoked Turkey',       p: 149.95 },
        { n: 'Meat Fajita',         p: 269.95 },
        { n: 'Chicken Fajita',      p: 239.95 },
        { n: 'Crispy',              p: 249.95 },
        { n: 'Shrimp Fajita',       p: 289.95 },
        { n: 'Miami Sandwich',      p: 289.95, b: 'pop' },
        { n: 'Cordon Bleu',         p: 249.95 },
        { n: 'Chicken Pane',        p: 199.95 },
      ]}
    ]
  },
  {
    id: 'sec-soups', icon: '🥣',
    title: 'Soups, Salads & Appetizers',
    sub: 'Fresh starts and sharing plates',
    subs: [
      { label: 'Soups', items: [
        { n: 'Orzo',             p: 69.95 },
        { n: 'Lentil',           p: 99.95 },
        { n: 'Mushroom Cream',   p: 115.95 },
        { n: 'Chicken Cream',    p: 149.95 },
        { n: 'Chicken Mushroom', p: 159.95 },
        { n: 'Seafood Soup',     p: 239.95 },
      ]},
      { label: 'Appetizers', items: [
        { n: 'Bruschetta',       p: 99.95 },
        { n: 'Fried Mozzarella', p: 129.95, b: 'pop' },
        { n: 'Chicken Strips',   p: 149.95 },
        { n: 'Texas Combo',      p: 229.95 },
        { n: 'West Fries',       p: 169.95 },
        { n: 'Spring Rolls',     p: 79.95 },
      ]},
      { label: 'Salads', items: [
        { n: 'Green Salad',     p: 59.95 },
        { n: 'East Salad',      p: 139.95 },
        { n: 'Fattoush',        p: 129.95 },
        { n: 'Greek Salad',     p: 129.95 },
        { n: 'Chicken Caesar',  p: 159.95, b: 'pop' },
        { n: 'Chef Salad',      p: 179.95 },
        { n: 'Tuna Corn Salad', p: 159.95 },
        { n: "Bibo's Salad",    p: 199.95, b: 'sig' },
        { n: 'Seafood Salad',   p: 249.95 },
        { n: 'Taco Salad',      p: 199.95 },
      ]}
    ]
  },
  {
    id: 'sec-coffee', icon: '☕',
    title: 'Espresso & Coffee',
    sub: 'Specialty beans, trained hands, every cup',
    subs: [
      { label: 'Espresso Based', items: [
        { n: 'Espresso',              p: 59.95 },
        { n: 'Espresso Double',       p: 79.95 },
        { n: 'Macchiato',             p: 59.95 },
        { n: 'Ristretto',             p: 89.95 },
        { n: 'Flat White',            p: 89.95, b: 'pop' },
        { n: 'Cappuccino',            p: 89.95, b: 'pop' },
        { n: 'Cafe Latte',            p: 82.95, b: 'pop' },
        { n: 'Americano',             p: 89.95 },
        { n: 'Mocha',                 p: 99.95 },
        { n: 'Nescafe',               p: 59.95 },
        { n: 'Turkish Coffee',        p: 79.95 },
        { n: 'Turkish Coffee Double', p: 99.95 },
      ]},
      { label: 'Specialty & Flavoured', items: [
        { n: 'Hazelnut Coffee', p: 79.95 },
        { n: 'French Coffee',   p: 84.95 },
        { n: 'Hot Chocolate',   p: 109.95 },
        { n: 'Sahlab',          p: 99.95 },
        { n: 'Hamos El Sham',   p: 99.95 },
        { n: 'Apple Cider',     p: 99.95 },
        { n: 'Orange Cider',    p: 99.95 },
        { n: 'Hot Butter',      p: 129.95 },
      ]},
      { label: 'Tea & Herbal', items: [
        { n: 'Tea',          p: 49.95 },
        { n: 'Tea With Milk',p: 79.95 },
        { n: 'Flavored Tea', p: 79.95 },
        { n: 'Green Tea',    p: 49.95 },
        { n: 'Earl Gray Tea',p: 69.95 },
        { n: 'Herbs',        p: 59.95 },
        { n: 'Herbal Mix',   p: 99.95 },
        { n: 'Herbal Plus',  p: 119.95 },
      ]}
    ]
  },
  {
    id: 'sec-juices', icon: '🍹',
    title: 'Fresh Juices & Cocktails',
    sub: 'Cold-pressed, blended to order',
    subs: [
      { label: 'Fresh Juices', items: [
        { n: 'Mango',         p: 109.95 },
        { n: 'Strawberry',    p: 99.95,  b: 'pop' },
        { n: 'Guava',         p: 99.95 },
        { n: 'Orange',        p: 109.95 },
        { n: 'Banana Milk',   p: 99.95 },
        { n: 'Kiwi',          p: 109.95 },
        { n: 'Avocado',       p: 129.95 },
        { n: 'Lemon',         p: 89.95 },
        { n: 'Lemon Mint',    p: 99.95,  b: 'pop' },
        { n: 'Watermelon',    p: 99.95 },
        { n: 'Orange Carrot', p: 99.95 },
        { n: 'Guava Mint',    p: 99.95 },
        { n: 'Pomegranate',   p: 99.95 },
      ]},
      { label: 'Cocktails & Specials', items: [
        { n: 'Detox',      p: 119.95 },
        { n: 'Florida',    p: 119.95 },
        { n: 'Pina Colada',p: 129.95, b: 'pop' },
        { n: 'Power',      p: 139.95 },
        { n: 'Mango Tango',p: 109.95 },
        { n: 'Sunshine',   p: 139.95 },
        { n: 'Pure Power', p: 139.95 },
        { n: 'Mojito',     p: 109.95, b: 'pop' },
        { n: 'Golden',     p: 129.95 },
      ]}
    ]
  },
  {
    id: 'sec-desserts', icon: '🍰',
    title: 'Soft Drinks & Desserts',
    sub: 'The perfect ending to your BIBOS experience',
    subs: [
      { label: 'Soft Drinks', items: [
        { n: 'Mineral Water',      p: 19.95 },
        { n: 'Spiro Spathis',      p: 49.95 },
        { n: 'Soda Water',         p: 69.95 },
        { n: 'V7 Can',             p: 59.95 },
        { n: 'Brill',              p: 69.95 },
        { n: 'Red Bull',           p: 69.95 },
        { n: 'Cherry Cola',        p: 99.95, b: 'pop' },
        { n: 'Pineapple Mint Soda',p: 129.95 },
      ]},
      { label: 'Desserts', items: [
        { n: 'Ice Cream Ball',    p: 69.95 },
        { n: 'Mix Ice Cream',     p: 129.95 },
        { n: 'Fruit Salad',       p: 79.95 },
        { n: 'Om Ali',            p: 79.95 },
        { n: 'Pancake',           p: 129.95 },
        { n: 'Waffle',            p: 129.95 },
        { n: 'Banana Split',      p: 199.95, b: 'pop' },
        { n: 'Cheese Cake',       p: 149.95, b: 'pop' },
        { n: 'Molten Nutella',    p: 139.95, b: 'pop' },
        { n: 'Molten Chocolate',  p: 139.95, b: 'pop' },
        { n: 'Brown Cake',        p: 119.95 },
        { n: 'Nutella Tajen',     p: 139.95 },
        { n: 'Lotus Madness',     p: 129.95, b: 'pop' },
        { n: 'Oreo Madness',      p: 129.95, b: 'pop' },
      ]}
    ]
  }
];

/* ── BADGE MAP ───────────────────────────── */
const BADGES = {
  sig:     ['pm-badge-sig',     'Signature'],
  pop:     ['pm-badge-pop',     'Popular'],
  premium: ['pm-badge-premium', 'Premium'],
  spicy:   ['pm-badge-spicy',   '🌶 Spicy'],
};

/* ── RENDER ──────────────────────────────── */
function badge(b) {
  if (!b) return '';
  const [cls, label] = BADGES[b] || BADGES.pop;
  return `<span class="pm-badge ${cls}">${label}</span>`;
}

function card(item) {
  const int_ = Math.floor(item.p);
  const dec  = (item.p % 1).toFixed(2).slice(1);
  return `
    <div class="pm-card">
      <div class="pm-card__info">
        <div class="pm-card__name">${item.n}</div>
        ${item.b ? `<div style="margin-top:4px">${badge(item.b)}</div>` : ''}
      </div>
      <div class="pm-card__price">${int_}<sup>${dec}</sup> <small>EGP</small></div>
    </div>`;
}

function section(cat) {
  const subsHTML = cat.subs.map(s => `
    ${s.label ? `<div class="pm-sub-label">${s.label}</div>` : ''}
    <div class="pm-items-grid" style="margin-bottom:${s.label ? '28px' : '0'}">
      ${s.items.map(card).join('')}
    </div>
  `).join('');

  return `
    <section class="pm-section pm-reveal" id="${cat.id}">
      <div class="pm-section__accent-line"></div>
      <div class="pm-section__head">
        <div class="pm-section__icon-wrap">${cat.icon}</div>
        <div>
          <h2 class="pm-section__title">${cat.title}</h2>
          <p class="pm-section__subtitle">${cat.sub}</p>
        </div>
      </div>
      ${subsHTML}
      <div class="pm-section__cta">
        <button class="btn btn-crimson" onclick="openModal()" style="font-size:.75rem;padding:12px 24px;">
          Order from This Section →
        </button>
      </div>
    </section>`;
}

document.getElementById('pm-menu-body').innerHTML = MENU.map(section).join('');

/* ── GSAP ANIMATIONS ─────────────────────── */
gsap.registerPlugin(ScrollTrigger);

// Section 3D reveal
gsap.utils.toArray('.pm-section').forEach(el => {
  gsap.fromTo(el,
    { opacity: 0, y: 64, rotateX: 7, transformPerspective: 1000 },
    { opacity: 1, y: 0,  rotateX: 0,
      duration: .9, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 84%', toggleActions: 'play none none none' }
    }
  );
});

// Card stagger per section
gsap.utils.toArray('.pm-section').forEach(sec => {
  const cards = sec.querySelectorAll('.pm-card');
  if (!cards.length) return;
  gsap.fromTo(cards,
    { opacity: 0, y: 22, scale: .96 },
    { opacity: 1, y: 0,  scale: 1,
      duration: .42, ease: 'power2.out',
      stagger: { amount: Math.min(cards.length * .04, .7) },
      scrollTrigger: { trigger: sec, start: 'top 78%', toggleActions: 'play none none none' }
    }
  );
});

// Hero parallax (emoji + title move at different speeds)
gsap.to('.pm-hero__emoji', {
  y: -80, ease: 'none',
  scrollTrigger: { trigger: '.pm-hero', start: 'top top', end: 'bottom top', scrub: 1.2 }
});
gsap.to('.pm-hero__title', {
  y: -40, ease: 'none',
  scrollTrigger: { trigger: '.pm-hero', start: 'top top', end: 'bottom top', scrub: 2 }
});

// Glow orbs follow scroll slowly
ScrollTrigger.create({
  start: 0, end: 'max', scrub: 3,
  onUpdate: self => {
    const p = self.progress;
    document.querySelectorAll('.glow-orb').forEach((orb, i) => {
      orb.style.transform = `translateY(${p * (i % 2 === 0 ? 120 : -80)}px)`;
    });
  }
});

/* ── 3D CARD TILT (desktop hover) ─────────── */
if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
  let lastCard = null;

  document.addEventListener('mousemove', e => {
    const card = e.target.closest('.pm-card');
    if (card !== lastCard) {
      if (lastCard) resetCard(lastCard);
      lastCard = card;
    }
    if (!card) return;
    const r = card.getBoundingClientRect();
    const rx = ((e.clientY - r.top  - r.height / 2) / (r.height / 2)) * -5;
    const ry = ((e.clientX - r.left - r.width  / 2) / (r.width  / 2)) *  5;
    card.style.transition = 'border-color .3s,background .3s,box-shadow .3s';
    card.style.transform  = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(8px)`;
  });

  document.addEventListener('mouseleave', e => {
    const card = e.target.closest?.('.pm-card');
    if (card) resetCard(card);
    lastCard = null;
  }, true);

  function resetCard(card) {
    card.style.transition = 'transform .5s ease, border-color .3s, background .3s, box-shadow .3s';
    card.style.transform  = 'perspective(700px) rotateX(0) rotateY(0) translateZ(0)';
  }
}

/* ── CANVAS PARTICLES ────────────────────── */
(function particles() {
  const canvas = document.getElementById('pm-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H;
  const mobile = innerWidth < 768;
  const N = mobile ? 28 : 65;

  const pts = Array.from({ length: N }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: .5 + Math.random() * 1.8,
    vx: (Math.random() - .5) * .25,
    vy: -.08 - Math.random() * .22,
    a: .15 + Math.random() * .45,
    hue: Math.random() > .55 ? 'crimson' : 'gold',
  }));

  function resize() {
    W = canvas.width  = innerWidth;
    H = canvas.height = innerHeight;
  }
  resize();
  addEventListener('resize', resize);

  function draw() {
    ctx.clearRect(0, 0, W, H);
    pts.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.hue === 'crimson'
        ? `rgba(220,20,60,${p.a})`
        : `rgba(232,184,0,${p.a * .75})`;
      ctx.fill();
      p.x += p.vx; p.y += p.vy;
      if (p.y < -8)      { p.y = H + 8; p.x = Math.random() * W; }
      if (p.x < -8)        p.x = W + 8;
      if (p.x > W + 8)     p.x = -8;
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ── CATEGORY NAV ────────────────────────── */
const catBtns = document.querySelectorAll('.pm-cat-btn');
const catNavEl = document.getElementById('pm-cat-nav');
const NAV_H = 68, CAT_H = 52;

catBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = document.getElementById(btn.dataset.id);
    if (!target) return;
    window.scrollTo({ top: target.getBoundingClientRect().top + scrollY - NAV_H - CAT_H - 12, behavior: 'smooth' });
  });
});

new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    catBtns.forEach(b => b.classList.toggle('active', b.dataset.id === e.target.id));
    const a = document.querySelector(`.pm-cat-btn[data-id="${e.target.id}"]`);
    if (a) a.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  });
}, { rootMargin: `-${NAV_H + CAT_H}px 0px -55% 0px`, threshold: 0 })
  .observe.call({ observe: el => el },
    ...document.querySelectorAll('.pm-section[id]'));

// Simpler: just observe individually
document.querySelectorAll('.pm-section[id]').forEach(s => {
  new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      catBtns.forEach(b => b.classList.toggle('active', b.dataset.id === e.target.id));
      const a = document.querySelector(`.pm-cat-btn[data-id="${e.target.id}"]`);
      if (a) a.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    });
  }, { rootMargin: `-${NAV_H + CAT_H}px 0px -55% 0px`, threshold: 0 }).observe(s);
});

/* ── MOBILE NAV ──────────────────────────── */
const burger = document.getElementById('pm-burger');
const mobileMenu = document.getElementById('pm-mobile');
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

/* ── ORDER MODAL ─────────────────────────── */
function openModal() {
  document.getElementById('pm-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  document.getElementById('pm-modal').classList.remove('open');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

const TOAST_INFO = {
  dinein:   { icon: '🍽️', title: 'Dine-In Selected!',  sub: 'A staff member will take your order shortly.' },
  pickup:   { icon: '🛍️', title: 'Pickup Selected!',   sub: 'Calling BIBOS to place your pickup order…' },
  delivery: { icon: '🚚', title: 'Delivery Selected!',  sub: 'Calling BIBOS to arrange your delivery…' },
};

function selectOrder(type) {
  closeModal();
  const info = TOAST_INFO[type];
  const toast = document.getElementById('pm-toast');
  toast.querySelector('.toast-icon').textContent  = info.icon;
  toast.querySelector('.toast-title').textContent = info.title;
  toast.querySelector('.toast-sub').textContent   = info.sub;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4500);
  if (type !== 'dinein') {
    setTimeout(() => { location.href = 'tel:+201011551565'; }, 900);
  }
}
