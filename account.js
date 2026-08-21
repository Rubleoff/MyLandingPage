/* ================= вкладка личного кабинета в шапке ================= */
/* появляется после регистрации в конструкторе и живёт на всех страницах */

const ACCOUNT_KEY = 'egor-account';

function readAccount() {
  try {
    const a = JSON.parse(localStorage.getItem(ACCOUNT_KEY) || 'null');
    return a && a.mail ? a : null;
  } catch { return null; }
}

function saveAccount(a) {
  try { localStorage.setItem(ACCOUNT_KEY, JSON.stringify(a)); } catch { /* приватный режим */ }
  renderAccount();
}

function dropAccount() {
  try { localStorage.removeItem(ACCOUNT_KEY); } catch { /* приватный режим */ }
  renderAccount();
}

const initial = (name, mail) => (name || mail || '?').trim().charAt(0).toUpperCase();

function renderAccount() {
  const bar = document.querySelector('.header__inner');
  if (!bar) return;

  document.getElementById('acct')?.remove();

  const a = readAccount();
  if (!a) return;

  const box = document.createElement('div');
  box.className = 'acct';
  box.id = 'acct';
  box.innerHTML = `
    <button class="acct__btn" type="button" aria-expanded="false" aria-controls="acctMenu">
      <span class="acct__ava">${initial(a.name, a.mail)}</span>
      <span class="acct__id">
        <b>${a.name || 'Личный кабинет'}</b>
        <i>${a.mail}</i>
      </span>
      <svg class="acct__chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m7 10 5 5 5-5"/></svg>
    </button>

    <div class="acct__menu" id="acctMenu" hidden>
      <div class="acct__head">
        <span class="acct__ava acct__ava--lg">${initial(a.name, a.mail)}</span>
        <div>
          <b>${a.name || 'Без имени'}</b>
          <i>${a.mail}</i>
        </div>
      </div>

      <ul class="acct__links">
        <li><a href="account.html">Мой проект</a></li>
        <li><a href="account.html">Сообщения</a></li>
        <li><a href="account.html">Файлы и платежи</a></li>
        <li><a href="account.html">Настройки профиля</a></li>
      </ul>

      <button class="acct__out" type="button" data-logout>Выйти из кабинета</button>
    </div>`;

  bar.append(box);

  const btn = box.querySelector('.acct__btn');
  const menu = box.querySelector('.acct__menu');

  const close = () => {
    menu.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    box.classList.remove('is-open');
  };

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = menu.hidden;
    menu.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    box.classList.toggle('is-open', open);
  });

  menu.addEventListener('click', (e) => {
    if (e.target.closest('[data-logout]')) dropAccount();
  });

  document.addEventListener('click', (e) => {
    if (!box.contains(e.target)) close();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) { close(); btn.focus(); }
  });
}

renderAccount();
