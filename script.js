/* ============ шапка: тень при скролле ============ */
const header = document.querySelector('.header');
const onScroll = () => header.classList.toggle('is-stuck', window.scrollY > 8);
onScroll();
addEventListener('scroll', onScroll, { passive: true });

/* ============ мобильное меню ============ */
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
});

nav.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  }
});

/* ============ карусели ============ */
document.querySelectorAll('[data-carousel]').forEach((root) => {
  const rail = root.querySelector('[data-rail]');
  const dotsBox = root.querySelector('[data-dots]');
  const prev = root.querySelector('[data-prev]');
  const next = root.querySelector('[data-next]');
  const slides = [...rail.children];

  const step = () => {
    const gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
    return slides[0].getBoundingClientRect().width + gap;
  };

  const pages = () => Math.max(1, Math.round(rail.scrollWidth / rail.clientWidth));

  // точки
  let dots = [];
  const buildDots = () => {
    dotsBox.innerHTML = '';
    dots = [];
    const n = pages();
    for (let i = 0; i < n; i++) {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', `Слайд ${i + 1}`);
      b.addEventListener('click', () => {
        rail.scrollTo({ left: (rail.scrollWidth / n) * i, behavior: 'smooth' });
      });
      dotsBox.append(b);
      dots.push(b);
    }
  };

  // подсветка карточки в центре + активная точка + состояние стрелок
  const sync = () => {
    const mid = rail.scrollLeft + rail.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;

    slides.forEach((s, i) => {
      const c = s.offsetLeft + s.offsetWidth / 2;
      const d = Math.abs(c - mid);
      if (d < bestDist) { bestDist = d; best = i; }
      s.classList.remove('is-active');
    });
    slides[best].classList.add('is-active');

    const max = rail.scrollWidth - rail.clientWidth;
    const ratio = max > 0 ? rail.scrollLeft / max : 0;
    const active = Math.round(ratio * (dots.length - 1));
    dots.forEach((d, i) => d.classList.toggle('is-on', i === active));

    prev.disabled = rail.scrollLeft < 4;
    next.disabled = rail.scrollLeft > max - 4;
  };

  prev.addEventListener('click', () => rail.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => rail.scrollBy({ left: step(), behavior: 'smooth' }));

  rail.addEventListener('scroll', () => {
    cancelAnimationFrame(rail._raf);
    rail._raf = requestAnimationFrame(sync);
  }, { passive: true });

  addEventListener('resize', () => { buildDots(); sync(); });

  buildDots();
  // стартуем со второй карточки — она в центре, как на макете
  requestAnimationFrame(() => {
    if (slides.length > 2) rail.scrollLeft = step() * 0.5;
    sync();
  });
});

/* ============ появление блоков при скролле ============ */
// карточки каруселей сюда не входят: у них своя логика transform
const reveals = document.querySelectorAll(
  '.hero__copy, .hero__visual, .perks li, .step, .brief__copy, .stack, .after li, .brief__cta, .card--contacts, .cta'
);

reveals.forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${(i % 4) * 70}ms`;
});

const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('is-in');
      // снимаем задержку, чтобы она не мешала hover-эффектам
      setTimeout(() => { e.target.style.transitionDelay = '0ms'; }, 900);
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

reveals.forEach((el) => io.observe(el));
