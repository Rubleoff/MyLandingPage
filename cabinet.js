/* ================= личный кабинет ================= */

const ACC_KEY = 'egor-account';
const PROJ_KEY = 'egor-project';
const CHAT_KEY = 'egor-chat';

const read = (k, fallback) => {
  try { return JSON.parse(localStorage.getItem(k) || 'null') || fallback; }
  catch { return fallback; }
};
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* приватный режим */ } };

/* данные показываем из конструктора, если человек его прошёл */
const account = read(ACC_KEY, { name: 'Иван Петров', mail: 'ivan@mail.ru' });
const project = {
  title: 'Сайт компании для стоматологии «Улыбка»',
  id: '250612',
  type: 'Сайт компании',
  goal: 'Получать заявки',
  size: '11 – 20',
  features: 8,
  start: '12 июня 2025',
  duration: '1 – 2 месяца',
  price: 45000,
  ...read(PROJ_KEY, {})
};

const STAGES = [
  ['Бриф и', 'конструктор'],
  ['Анализ', 'и планирование'],
  ['Дизайн'],
  ['Вёрстка', 'и разработка'],
  ['Тестирование'],
  ['Запуск', 'и передача']
];
const STAGE_NOW = 3;
const PROGRESS = 60;

const ini = (s) => (s || '?').trim().charAt(0).toUpperCase();
const money = (n) => Number(n).toLocaleString('ru-RU');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const ICONS = {
  edit: '<path d="m4 20 1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4 1Z"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 5.5A1.5 1.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A1.5 1.5 0 0 0 5.5 15"/>',
  eye: '<path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.6"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M8 3.5v3M16 3.5v3"/>',
  clock: '<circle cx="12" cy="12" r="8.2"/><path d="M12 7.2V12l3.2 2"/>',
  up: '<path d="M12 17V7m0 0-4 4m4-4 4 4"/><path d="M4 20h16"/>',
  send: '<path d="M4 12h15m0 0-6-6m6 6-6 6"/>',
  clip: '<path d="M16.5 8 9.6 14.9a2.5 2.5 0 0 0 3.5 3.5l7.4-7.4a4.5 4.5 0 0 0-6.4-6.4l-7.4 7.4a6.5 6.5 0 0 0 9.2 9.2l6.1-6.1"/>',
  smile: '<circle cx="12" cy="12" r="8.4"/><path d="M9 14.2a4 4 0 0 0 6 0M9.3 9.6h.1M14.6 9.6h.1"/>',
  down: '<path d="M12 4v11m0 0-4-4m4 4 4-4"/><path d="M5 20h14"/>',
  design: '<path d="M4 20V5h9v15M13 10h7v10M7 8h3M7 12h3M7 16h3"/>'
};
const ic = (n, w = 1.5) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]}</svg>`;
const tick = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';

/* ---------- переписка ---------- */
const DEFAULT_CHAT = [
  {
    me: false, name: 'Егор Соломахин', role: 'Исполнитель', time: 'Вчера, 16:42',
    text: 'Привет! Приступили к разработке дизайна главной страницы. Вот первый вариант структуры. Скоро отправим вам макет.',
    file: { name: 'Главная_страница_структура.pdf', size: '1.2 МБ', kind: 'pdf' }
  },
  { me: true, time: 'Вчера, 17:15', text: 'Отлично, спасибо! Хотел уточнить: на главном экране можно добавить блок с акциями?' },
  { me: false, name: 'Егор Соломахин', time: 'Вчера, 17:20', text: 'Да, конечно. Добавим блок «Акции и спецпредложения» после блока с услугами. Учтём ваши пожелания.' },
  { me: true, time: 'Сегодня, 09:08', text: 'Прикрепляю логотип в новом формате и примеры сайтов, которые нравятся по стилю.' }
];
let chat = read(CHAT_KEY, DEFAULT_CHAT);

const FILES = [
  { name: 'Главная_страница_структура.pdf', size: '1.2 МБ', kind: 'pdf', when: 'вчера, 16:42', by: 'Егор Соломахин' },
  { name: 'Логотип_Улыбка.svg', size: '48 КБ', kind: 'img', when: 'сегодня, 09:08', by: account.name },
  { name: 'Референсы_сайтов.zip', size: '14 МБ', kind: 'zip', when: 'сегодня, 09:08', by: account.name },
  { name: 'Бриф_проекта.pdf', size: '340 КБ', kind: 'pdf', when: '3 июня, 11:20', by: 'Система' }
];

const TASKS = [
  { stage: 'Бриф и конструктор', done: true, items: [['Заполнена анкета проекта', true], ['Согласован состав работ', true], ['Подписан договор', true]] },
  { stage: 'Анализ и планирование', done: true, items: [['Разбор конкурентов', true], ['Структура сайта', true], ['План работ и сроки', true]] },
  { stage: 'Дизайн', done: false, items: [['Прототип главной страницы', true], ['Дизайн главной страницы', true], ['Дизайн внутренних страниц', false], ['Мобильная версия макетов', false]] },
  { stage: 'Вёрстка и разработка', done: false, items: [['Вёрстка макетов', false], ['Подключение форм', false], ['Наполнение контентом', false]] },
  { stage: 'Тестирование', done: false, items: [['Проверка на устройствах', false], ['Правки по итогам теста', false]] },
  { stage: 'Запуск и передача', done: false, items: [['Публикация на домене', false], ['Передача доступов', false], ['Инструкция по работе с сайтом', false]] }
];

let tab = 'chat';
let view = 'project';
let uploads = [];

/* ---------- шапка ---------- */
document.getElementById('userName').textContent = account.name || 'Личный кабинет';
document.getElementById('userMail').textContent = account.mail || '';
document.getElementById('userAva').textContent = ini(account.name || account.mail);

const userBox = document.getElementById('user');
const userBtn = userBox.querySelector('.user__btn');
const userMenu = document.getElementById('userMenu');

userBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  const open = userMenu.hidden;
  userMenu.hidden = !open;
  userBtn.setAttribute('aria-expanded', String(open));
  userBox.classList.toggle('is-open', open);
});
document.addEventListener('click', (e) => {
  if (!userBox.contains(e.target)) {
    userMenu.hidden = true;
    userBox.classList.remove('is-open');
    userBtn.setAttribute('aria-expanded', 'false');
  }
});

/* боковое меню на узких экранах */
const side = document.getElementById('side');
const sideToggle = document.getElementById('sideToggle');
sideToggle.addEventListener('click', () => {
  const open = side.classList.toggle('is-open');
  sideToggle.setAttribute('aria-expanded', String(open));
});

/* ---------- части экрана проекта ---------- */
function progressHTML() {
  return `
  <section class="card" id="progress">
    <div class="card__head">
      <h2 class="card__h">Прогресс проекта</h2>
      <button class="ghost-pill" type="button" data-stages>Что означают этапы? <span>?</span></button>
    </div>

    <ol class="track">
      ${STAGES.map((s, i) => {
        const n = i + 1;
        const state = n < STAGE_NOW ? 'is-done' : n === STAGE_NOW ? 'is-now' : '';
        return `<li class="track__i ${state}">
          <span class="track__n">${n < STAGE_NOW ? tick : n}</span>
          <span class="track__t">${s.join('<br>')}</span>
        </li>`;
      }).join('')}
    </ol>

    <div class="stage">
      <span class="stage__ic">${ic('design')}</span>
      <div class="stage__body">
        <b>Этап ${STAGE_NOW} из ${STAGES.length}: ${STAGES[STAGE_NOW - 1].join(' ')}</b>
        <p>Мы разрабатываем дизайн всех страниц сайта. Вы получите первые макеты на согласование.</p>
      </div>
      <div class="stage__when">
        <span class="stage__when-ic">${ic('cal')}</span>
        <div><i>Ориентировочно</i><b>12 – 16 июня</b></div>
      </div>
      <div class="stage__bar">
        <span class="stage__bar-line"><i style="--w:${PROGRESS}%"></i></span>
        <b>${PROGRESS}%</b>
      </div>
    </div>
  </section>`;
}

function fileRow(f, compact) {
  const kind = { pdf: 'PDF', img: 'SVG', zip: 'ZIP' }[f.kind] || 'FILE';
  return `<div class="frow ${compact ? 'frow--sm' : ''}">
    <span class="frow__ic frow__ic--${f.kind}">${kind}</span>
    <div class="frow__body">
      <b>${esc(f.name)}</b>
      <i>${f.size}${f.when ? ` · ${f.when}` : ''}${f.by ? ` · ${esc(f.by)}` : ''}</i>
    </div>
    <button class="frow__dl" type="button" aria-label="Скачать ${esc(f.name)}">${ic('down', 1.6)}</button>
  </div>`;
}

function chatHTML() {
  return `
  <div class="chat" id="chat">
    <div class="chat__list" id="chatList">
      ${chat.map((m) => `
        <article class="msg ${m.me ? 'msg--me' : ''}">
          <span class="msg__ava">${ini(m.me ? account.name : m.name)}</span>
          <div class="msg__body">
            <p class="msg__top">
              <b>${esc(m.me ? (account.name || 'Вы') : m.name)}</b>
              ${m.role ? `<span class="msg__role">${m.role}</span>` : ''}
              <i>${m.time}</i>
            </p>
            <p class="msg__text">${esc(m.text).replace(/\n/g, '<br>')}</p>
            ${m.file ? fileRow(m.file, true) : ''}
          </div>
        </article>`).join('')}

      <span class="typing" aria-label="Собеседник печатает"><i></i><i></i><i></i></span>
    </div>

    <form class="composer" id="composer">
      <input class="composer__input" type="text" name="msg" placeholder="Напишите сообщение..." autocomplete="off">
      <button class="composer__act" type="button" data-attach aria-label="Прикрепить файл">${ic('clip', 1.6)}</button>
      <button class="composer__act" type="button" data-emoji aria-label="Эмодзи">${ic('smile', 1.6)}</button>
      <button class="composer__send" type="submit" aria-label="Отправить">${ic('send', 2)}</button>
    </form>
  </div>`;
}

function filesHTML() {
  return `<div class="files-tab">${FILES.map((f) => fileRow(f)).join('')}</div>`;
}

function tasksHTML() {
  return `<div class="tasks-tab">
    ${TASKS.map((g, i) => `
      <section class="tgroup ${i + 1 < STAGE_NOW ? 'is-done' : ''} ${i + 1 === STAGE_NOW ? 'is-now' : ''}">
        <h3><span class="tgroup__n">${i + 1}</span>${g.stage}</h3>
        <ul>${g.items.map(([t, done]) => `<li class="${done ? 'is-ok' : ''}"><span class="tmark">${tick}</span>${t}</li>`).join('')}</ul>
      </section>`).join('')}
  </div>`;
}

function projectHTML() {
  return `
  <div class="proj">
    <div class="proj__main">
      <h1 class="cab__h">Мой проект</h1>

      <p class="proj__sub">
        ${esc(project.title)}
        <button class="icon-btn" type="button" data-rename aria-label="Переименовать проект">${ic('edit', 1.6)}</button>
      </p>

      <button class="idpill" type="button" data-copy="#${project.id}">
        ID проекта: #${project.id} ${ic('copy', 1.6)}
      </button>

      ${progressHTML()}

      <section class="card card--tabs">
        <div class="tabs" role="tablist">
          <button class="tab ${tab === 'chat' ? 'is-on' : ''}" type="button" role="tab" data-tab="chat">Обсуждение</button>
          <button class="tab ${tab === 'files' ? 'is-on' : ''}" type="button" role="tab" data-tab="files">Файлы</button>
          <button class="tab ${tab === 'tasks' ? 'is-on' : ''}" type="button" role="tab" data-tab="tasks">Задачи и этапы</button>
        </div>
        <div class="tabs__body">
          ${tab === 'chat' ? chatHTML() : tab === 'files' ? filesHTML() : tasksHTML()}
        </div>
      </section>

      <section class="drop" id="drop">
        <span class="drop__ic">${ic('up', 1.6)}</span>
        <b>Прикрепить материалы</b>
        <p>Перетащите файлы сюда или нажмите для выбора</p>
        <i>Любые файлы до 50 МБ</i>
        <input type="file" id="picker" multiple hidden>
        ${uploads.length ? `<ul class="drop__list">${uploads.map((u) => `<li>${esc(u)}</li>`).join('')}</ul>` : ''}
      </section>
    </div>

    <aside class="proj__side">
      <section class="card">
        <div class="card__head">
          <h2 class="card__h">О проекте</h2>
          <a class="card__link" href="constructor.html">Изменить</a>
        </div>
        <dl class="about">
          <div><dt>Тип сайта</dt><dd>${esc(project.type)}</dd></div>
          <div><dt>Цель</dt><dd>${esc(project.goal)}</dd></div>
          <div><dt>Страниц</dt><dd>${esc(project.size)}</dd></div>
          <div><dt>Функций</dt><dd>${project.features} функций</dd></div>
          <div><dt>Сроки</dt><dd>Старт: ${esc(project.start)}<br>Срок: ${esc(project.duration)}</dd></div>
          <div><dt>Стоимость</dt><dd>${money(project.price)} ₽</dd></div>
        </dl>
        <button class="btn btn--ghost btn--wide" type="button" data-brief>${ic('eye', 1.6)} Посмотреть бриф</button>
      </section>

      <section class="card" id="payments">
        <div class="card__head">
          <h2 class="card__h">Платежи</h2>
          <button class="card__link" type="button" data-history>История</button>
        </div>

        <p class="pay__label">Оплачено</p>
        <p class="pay__row"><b class="pay__sum">${money(Math.round(project.price / 3))} ₽</b><span class="paid">Оплачено</span></p>

        <p class="pay__label">Следующий платеж</p>
        <p class="pay__sum">${money(Math.round((project.price / 3) * 2))} ₽</p>
        <p class="pay__note">После согласования дизайна</p>

        <button class="btn btn--primary btn--wide" type="button" data-pay>Перейти к оплате</button>
      </section>

      <section class="card">
        <h2 class="card__h">Ваш менеджер</h2>
        <div class="mgr">
          <span class="mgr__ava">ЕС</span>
          <div>
            <b>Егор Соломахин</b>
            <span class="mgr__on"><i></i>На связи</span>
          </div>
        </div>
        <p class="mgr__time">${ic('clock', 1.6)} Среднее время ответа: 15 мин</p>
        <div class="mgr__links">
          <button class="mgr__btn" type="button" data-support>${ic('send', 1.6)} Telegram</button>
          <button class="mgr__btn mgr__btn--wa" type="button" data-support>${ic('send', 1.6)} WhatsApp</button>
        </div>
        <button class="btn btn--outline btn--wide" type="button" data-call>Запросить звонок</button>
      </section>
    </aside>
  </div>`;
}

/* ---------- профиль и настройки ---------- */
function profileHTML() {
  return `
  <div class="pane">
    <h1 class="cab__h">Профиль</h1>
    <p class="pane__sub">Эти данные видит ваш менеджер и по ним мы связываемся по проекту.</p>

    <form class="card pane__card" id="profileForm">
      <label class="cfield"><span class="cfield__t">Имя</span>
        <input class="field__input" type="text" name="name" value="${esc(account.name || '')}"></label>

      <label class="cfield"><span class="cfield__t">E-mail</span>
        <input class="field__input" type="email" name="mail" value="${esc(account.mail || '')}">
        <span class="cfield__hint">По нему вы входите в кабинет</span></label>

      <label class="cfield"><span class="cfield__t">Телефон</span>
        <input class="field__input" type="tel" name="phone" value="${esc(account.phone || '')}" placeholder="+7 999 000-00-00"></label>

      <label class="cfield"><span class="cfield__t">Телеграм</span>
        <input class="field__input" type="text" name="tg" value="${esc(account.tg || '')}" placeholder="@username"></label>

      <p class="form-note" id="profileNote" role="status" hidden></p>
      <button class="btn btn--primary" type="submit">Сохранить изменения</button>
    </form>
  </div>`;
}

function settingsHTML() {
  const s = account.settings || { mailNotify: true, tgNotify: false, digest: true };
  const row = (id, t, d, on) => `
    <label class="toggle">
      <input type="checkbox" name="${id}" ${on ? 'checked' : ''}>
      <span class="toggle__sw"></span>
      <span class="toggle__t"><b>${t}</b><i>${d}</i></span>
    </label>`;

  return `
  <div class="pane">
    <h1 class="cab__h">Настройки</h1>
    <p class="pane__sub">Как и о чём мы вам сообщаем.</p>

    <form class="card pane__card" id="settingsForm">
      ${row('mailNotify', 'Уведомления на почту', 'Смена этапа, новые сообщения и счета', s.mailNotify)}
      ${row('tgNotify', 'Дублировать в телеграм', 'Быстрые уведомления в мессенджер', s.tgNotify)}
      ${row('digest', 'Еженедельная сводка', 'Что сделали за неделю и что дальше', s.digest)}
      <p class="form-note" id="setNote" role="status" hidden></p>
    </form>

    <div class="card pane__card pane__card--danger">
      <b>Удалить аккаунт</b>
      <p>Кабинет и история проекта будут удалены из этого браузера. Действие необратимо.</p>
      <button class="btn btn--danger" type="button" data-wipe>Удалить аккаунт</button>
    </div>
  </div>`;
}

/* ---------- отрисовка ---------- */
const viewEl = document.getElementById('view');

function render() {
  viewEl.innerHTML = view === 'profile' ? profileHTML()
    : view === 'settings' ? settingsHTML()
    : projectHTML();

  document.querySelectorAll('.side__link')
    .forEach((b) => b.classList.toggle('is-on', b.dataset.nav === navHint));

  if (view === 'project') {
    const list = document.getElementById('chatList');
    if (list) list.scrollTop = list.scrollHeight;
  }
}

let navHint = 'project';

function goto(target) {
  navHint = target;
  side.classList.remove('is-open');
  sideToggle.setAttribute('aria-expanded', 'false');
  userMenu.hidden = true;
  userBox.classList.remove('is-open');

  if (target === 'profile' || target === 'settings') { view = target; render(); return scrollTop(); }

  view = 'project';
  if (target === 'files') tab = 'files';
  if (target === 'chat') tab = 'chat';
  render();

  if (target === 'pay') document.getElementById('payments')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  else if (target === 'chat' || target === 'files') document.querySelector('.card--tabs')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  else scrollTop();
}

const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

/* ---------- события ---------- */
document.addEventListener('click', (e) => {
  const nav = e.target.closest('[data-nav]');
  if (nav) return goto(nav.dataset.nav);

  if (e.target.closest('[data-logout]')) {
    try { localStorage.removeItem(ACC_KEY); } catch { /* приватный режим */ }
    location.href = 'index.html';
    return;
  }

  const tabBtn = e.target.closest('[data-tab]');
  if (tabBtn) { tab = tabBtn.dataset.tab; return render(); }

  const copy = e.target.closest('[data-copy]');
  if (copy) {
    navigator.clipboard?.writeText(copy.dataset.copy);
    copy.classList.add('is-copied');
    setTimeout(() => copy.classList.remove('is-copied'), 1400);
    return;
  }

  if (e.target.closest('[data-rename]')) {
    const next = prompt('Название проекта', project.title);
    if (next && next.trim()) {
      project.title = next.trim();
      write(PROJ_KEY, project);
      render();
    }
    return;
  }

  if (e.target.closest('[data-wipe]')) {
    [ACC_KEY, PROJ_KEY, CHAT_KEY, 'egor-constructor'].forEach((k) => {
      try { localStorage.removeItem(k); } catch { /* приватный режим */ }
    });
    location.href = 'index.html';
    return;
  }

  const stub = e.target.closest('[data-support],[data-brief],[data-pay],[data-history],[data-call],[data-stages],[data-emoji],.frow__dl,#bell');
  if (stub) return toast(stubText(stub));

  // сам input лежит внутри зоны — иначе его же клик уходил бы в бесконечный цикл
  if (e.target.id === 'picker') return;
  if (e.target.closest('[data-attach]') || e.target.closest('#drop')) {
    document.getElementById('picker')?.click();
  }
});

function stubText(el) {
  if (el.id === 'bell') return 'Новых уведомлений нет — последнее вы уже прочитали.';
  if (el.hasAttribute('data-support')) return 'Чат поддержки откроется здесь — в макете переписка идёт в блоке «Обсуждение».';
  if (el.hasAttribute('data-brief')) return 'Бриф проекта: откроется PDF с ответами из конструктора.';
  if (el.hasAttribute('data-pay')) return 'Оплата подключается на боевом сайте — здесь макет.';
  if (el.hasAttribute('data-history')) return 'История платежей: пока один платёж от 3 июня.';
  if (el.hasAttribute('data-call')) return 'Заявка на звонок принята — менеджер наберёт в течение 15 минут.';
  if (el.hasAttribute('data-stages')) return 'Этапы идут по порядку: бриф, планирование, дизайн, разработка, тестирование и запуск.';
  if (el.hasAttribute('data-emoji')) return 'Панель эмодзи появится на боевом сайте.';
  return 'Файл скачается на боевом сайте — здесь макет.';
}

/* всплывающая подсказка вместо неработающих в макете действий */
let toastTimer;
function toast(text) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.className = 'toast';
    document.body.append(t);
  }
  t.textContent = text;
  t.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('is-on'), 3200);
}

/* отправка сообщения */
document.addEventListener('submit', (e) => {
  if (e.target.id === 'composer') {
    e.preventDefault();
    const input = e.target.querySelector('[name="msg"]');
    const text = input.value.trim();
    if (!text) return;

    const now = new Date();
    chat = [...chat, {
      me: true, text,
      time: `Сегодня, ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
    }];
    write(CHAT_KEY, chat);
    render();
    document.querySelector('.composer__input')?.focus();
    return;
  }

  if (e.target.id === 'profileForm') {
    e.preventDefault();
    const f = e.target;
    const name = f.querySelector('[name="name"]').value.trim();
    const mail = f.querySelector('[name="mail"]').value.trim();
    const note = document.getElementById('profileNote');

    if (!name) { note.textContent = 'Укажите имя — его видит менеджер.'; note.hidden = false; return; }
    if (!/^[^@\s]+@[^@\s.]+\.[^@\s]+$/.test(mail)) { note.textContent = 'Проверьте e-mail: похоже, в адресе опечатка.'; note.hidden = false; return; }

    Object.assign(account, {
      name, mail,
      phone: f.querySelector('[name="phone"]').value.trim(),
      tg: f.querySelector('[name="tg"]').value.trim()
    });
    write(ACC_KEY, account);

    document.getElementById('userName').textContent = account.name;
    document.getElementById('userMail').textContent = account.mail;
    document.getElementById('userAva').textContent = ini(account.name);

    note.textContent = 'Сохранено.';
    note.hidden = false;
    note.classList.add('is-ok');
  }
});

/* настройки сохраняются сразу */
document.addEventListener('change', (e) => {
  const form = e.target.closest('#settingsForm');
  if (form) {
    account.settings = {
      mailNotify: form.querySelector('[name="mailNotify"]').checked,
      tgNotify: form.querySelector('[name="tgNotify"]').checked,
      digest: form.querySelector('[name="digest"]').checked
    };
    write(ACC_KEY, account);
    const n = document.getElementById('setNote');
    n.textContent = 'Настройки сохранены.';
    n.hidden = false;
    n.classList.add('is-ok');
    return;
  }

  if (e.target.id === 'picker') {
    uploads = [...uploads, ...[...e.target.files].map((f) => `${f.name} — ${(f.size / 1048576).toFixed(1)} МБ`)];
    render();
    toast(`Добавлено файлов: ${e.target.files.length}. На боевом сайте они уйдут менеджеру.`);
  }
});

/* перетаскивание файлов */
document.addEventListener('dragover', (e) => {
  if (e.target.closest('#drop')) { e.preventDefault(); document.getElementById('drop').classList.add('is-over'); }
});
document.addEventListener('dragleave', (e) => {
  if (e.target.closest('#drop')) document.getElementById('drop').classList.remove('is-over');
});
document.addEventListener('drop', (e) => {
  const zone = e.target.closest('#drop');
  if (!zone) return;
  e.preventDefault();
  zone.classList.remove('is-over');
  uploads = [...uploads, ...[...e.dataTransfer.files].map((f) => `${f.name} — ${(f.size / 1048576).toFixed(1)} МБ`)];
  render();
  toast(`Добавлено файлов: ${e.dataTransfer.files.length}. На боевом сайте они уйдут менеджеру.`);
});

render();
