/* общий скрипт для внутренних страниц: шапка + бургер */
const header = document.querySelector('.header');
const onScroll = () => header.classList.toggle('is-stuck', window.scrollY > 8);
onScroll();
addEventListener('scroll', onScroll, { passive: true });

const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

if (burger && nav) {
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
}
