/* ================= конструктор услуг ================= */

const ICON = {
  landing: '<path d="M4 5h16v14H4z"/><path d="M4 9h16M7.5 12h4M7.5 15h6"/>',
  company: '<path d="M4 20V5h9v15M13 10h7v10M7 8h3M7 11.5h3M7 15h3M16 13h1.5M16 16.5h1.5"/>',
  shop: '<path d="M3.5 5h2l2.2 9.5h9.1L19 8H6.2"/><circle cx="9.5" cy="19" r="1.4"/><circle cx="16.5" cy="19" r="1.4"/>',
  service: '<circle cx="8.5" cy="8" r="2.6"/><circle cx="16.5" cy="10.5" r="1.8"/><path d="M4 19c.7-2.6 2.4-4 4.5-4s3.8 1.4 4.5 4M14 19c.4-1.7 1.4-2.7 2.8-2.7s2.4 1 2.8 2.7"/>',
  other: '<path d="M4 8.5h16V19H4z"/><path d="M9 8.5V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2.5"/>',
  leads: '<path d="m4 16 5-5 3.5 3.5L20 7"/><path d="M15.5 7H20v4.5"/>',
  sell: '<path d="M3.5 5h2l2.2 9.5h9.1L19 8H6.2"/><circle cx="9.5" cy="19" r="1.4"/><circle cx="16.5" cy="19" r="1.4"/>',
  tell: '<circle cx="12" cy="12" r="8.2"/><path d="M12 16.5v-5M12 8.2v.15"/>',
  brand: '<path d="m12 4 2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4L4.2 9.7l5.4-.8L12 4Z"/>',
  pages: '<rect x="4.5" y="3.5" width="15" height="17" rx="2"/><path d="M8 8h3M13 8h3M8 12h3M13 12h3M8 16h3M13 16h3"/>',
  func: '<circle cx="8.5" cy="8" r="2.4"/><circle cx="15.5" cy="10.5" r="1.7"/><path d="M4.5 19c.6-2.4 2.2-3.7 4-3.7s3.4 1.3 4 3.7M13.5 19c.4-1.6 1.3-2.5 2.5-2.5s2.1.9 2.5 2.5"/>',
  clock: '<circle cx="12" cy="12" r="8.2"/><path d="M12 7.2V12l3.2 2"/>',
  spark: '<path d="m12 4 1.8 4.7L18.5 10.5 13.8 12.3 12 17l-1.8-4.7L5.5 10.5l4.7-1.8L12 4Z"/>',
  test: '<path d="M9.5 3.5v5.2L5 17.5A2 2 0 0 0 6.8 20.5h10.4A2 2 0 0 0 19 17.5l-4.5-8.8V3.5"/><path d="M8.5 3.5h7M7.4 14.5h9.2"/>',
  othergoal: '<path d="M20.5 11.5a7.5 7.5 0 0 1-7.5 7.5H7.6L3.5 21.8l1.1-4A7.5 7.5 0 1 1 20.5 11.5Z"/><path d="M9 11.5h.1M12 11.5h.1M15 11.5h.1"/>'
};

const svg = (name) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${ICON[name] || ICON.other}</svg>`;

/* ---------- шаги и вопросы ---------- */
const STEPS = [
  {
    title: 'Тип сайта',
    questions: [
      {
        id: 'type', label: 'Какой сайт вам нужен?', kind: 'tiles', required: true,
        summary: 'Тип сайта',
        options: [
          { v: 'landing', t: 'Лендинг',          d: 'Одностраничный сайт для привлечения заявок', ic: 'landing', price: 45000 },
          { v: 'company', t: 'Сайт компании',    d: 'Многостраничный сайт для бизнеса',           ic: 'company', price: 90000 },
          { v: 'shop',    t: 'Интернет-магазин', d: 'Сайт для продажи товаров онлайн',            ic: 'shop',    price: 150000 },
          { v: 'service', t: 'Веб-сервис',       d: 'Сложный проект с личным кабинетом',          ic: 'service', price: 220000 },
          { v: 'other',   t: 'Другое',           d: 'Нестандартный проект или не знаю',           ic: 'other',   price: 60000 }
        ]
      },
      {
        id: 'goal', label: 'Какая цель создания сайта?', kind: 'chips', required: true,
        summary: 'Цель',
        options: [
          { v: 'leads', t: 'Получать заявки', ic: 'leads' },
          { v: 'sell',  t: 'Продавать товары или услуги', ic: 'sell' },
          { v: 'tell',  t: 'Рассказать о компании и услугах', ic: 'tell' },
          { v: 'brand', t: 'Повысить узнаваемость бренда', ic: 'brand' },
          { v: 'test',  t: 'Протестировать идею (минимальный продукт)', ic: 'test' },
          { v: 'goal-other', t: 'Другая цель', ic: 'othergoal' }
        ]
      },
      {
        id: 'have', label: 'Что у вас уже есть?', kind: 'checks', multi: true,
        summary: 'Что уже есть', helpText: 'Не знаете, что это значит?',
        options: [
          { v: 'logo',   t: 'Логотип' },
          { v: 'design', t: 'Дизайн / Макеты', price: -15000 },
          { v: 'texts',  t: 'Тексты' },
          { v: 'photo',  t: 'Фотографии' },
          { v: 'video',  t: 'Видеоматериалы' },
          { v: 'domain', t: 'Домен' },
          { v: 'host',   t: 'Хостинг' },
          { v: 'none',   t: 'Ничего нет' }
        ]
      }
    ]
  },
  {
    title: 'Цели и задачи',
    questions: [
      {
        id: 'audience', label: 'Кто ваши клиенты?', kind: 'chips', required: true,
        summary: 'Аудитория',
        options: [
          { v: 'b2c', t: 'Частные клиенты' },
          { v: 'b2b', t: 'Другой бизнес' },
          { v: 'gov', t: 'Госструктуры и НКО' },
          { v: 'mix', t: 'И те, и другие' }
        ]
      },
      {
        id: 'tasks', label: 'Какие задачи должен решать сайт?', kind: 'checks', multi: true,
        summary: 'Задачи сайта',
        options: [
          { v: 'orders',  t: 'Продажи и заказы', price: 20000 },
          { v: 'calls',   t: 'Заявки и звонки' },
          { v: 'trust',   t: 'Имидж и доверие' },
          { v: 'support', t: 'Поддержка клиентов', price: 15000 },
          { v: 'hr',      t: 'Найм сотрудников', price: 12000 },
          { v: 'content', t: 'Обучение и контент', price: 18000 }
        ]
      }
    ]
  },
  {
    title: 'Контент',
    questions: [
      {
        id: 'size', label: 'Каким будет объём сайта?', kind: 'chips', required: true,
        summary: 'Объём',
        options: [
          { v: 's', t: 'До 5 экранов', price: 0 },
          { v: 'm', t: '5–10 страниц', price: 25000 },
          { v: 'l', t: '10–30 страниц', price: 70000 },
          { v: 'xl', t: 'Больше 30 страниц', price: 140000 }
        ]
      },
      {
        id: 'texts', label: 'Кто готовит тексты?', kind: 'chips', required: true,
        summary: 'Тексты',
        options: [
          { v: 'ready',  t: 'Тексты готовы', price: 0 },
          { v: 'drafts', t: 'Есть черновики', price: 8000 },
          { v: 'writer', t: 'Нужен копирайтер', price: 25000 }
        ]
      },
      {
        id: 'media', label: 'Что с фото и графикой?', kind: 'chips', required: true,
        summary: 'Фото и графика',
        options: [
          { v: 'own',   t: 'Свои материалы', price: 0 },
          { v: 'stock', t: 'Подберём стоковые', price: 6000 },
          { v: 'shoot', t: 'Нужна съёмка', price: 40000 }
        ]
      }
    ]
  },
  {
    title: 'Функции',
    questions: [
      {
        id: 'features', label: 'Какие функции нужны на сайте?', kind: 'checks', multi: true,
        summary: 'Функции',
        options: [
          { v: 'form',    t: 'Форма заявки', price: 0 },
          { v: 'pay',     t: 'Онлайн-оплата', price: 25000 },
          { v: 'account', t: 'Личный кабинет', price: 60000 },
          { v: 'crm',     t: 'Интеграция с CRM', price: 20000 },
          { v: 'catalog', t: 'Каталог с фильтрами', price: 35000 },
          { v: 'blog',    t: 'Блог или новости', price: 15000 },
          { v: 'calc',    t: 'Калькулятор стоимости', price: 22000 },
          { v: 'lang',    t: 'Вторая языковая версия', price: 30000 },
          { v: 'chat',    t: 'Онлайн-чат', price: 8000 },
          { v: 'booking', t: 'Запись по календарю', price: 25000 }
        ]
      }
    ]
  },
  {
    title: 'Сроки',
    questions: [
      {
        id: 'deadline', kind: 'date', required: true, summary: 'Дата запуска',
        label: 'К какой дате нужен готовый проект?',
        sub: 'Выберите ориентировочную дату запуска. Это поможет нам правильно спланировать работу.'
      }
    ]
  },
  {
    title: 'Контакты',
    questions: [
      {
        id: 'contacts', kind: 'contacts',
        label: 'Куда отправить расчёт?',
        sub: 'Оставьте свои контакты — мы отправим вам расчёт стоимости и сводку по проекту.'
      }
    ]
  }
];

/* ---------- даты ---------- */
const MONTHS = ['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];
const MONTHS_IN = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const DOW = ['Воскресенье','Понедельник','Вторник','Среда','Четверг','Пятница','Суббота'];

const midnight = new Date();
midnight.setHours(0, 0, 0, 0);

const key = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const daysLeft = (d) => Math.round((d - midnight) / 86400000);

/* насколько срок комфортный — от этого зависит и текст, и надбавка */
function tempo(days) {
  if (days <= 14) return { mult: 1.3,  t: 'Очень сжатый срок',    d: 'Работаем в ускоренном режиме, стоимость выше' };
  if (days <= 45) return { mult: 1.15, t: 'Достаточно времени',   d: 'Хватит на качественную разработку' };
  return             { mult: 1,    t: 'Спокойный график',     d: 'Успеем спроектировать всё без спешки' };
}

/* ---------- состояние ---------- */
const KEY = 'egor-constructor';
let answers = {};
let step = 0;

try {
  const saved = JSON.parse(localStorage.getItem(KEY) || '{}');
  if (saved && typeof saved === 'object') {
    answers = saved.answers || {};
    step = Math.min(saved.step || 0, STEPS.length - 1);
  }
} catch { /* повреждённые данные — начинаем с чистого листа */ }

const store = () => {
  // пароли в localStorage не кладём — они живут только в памяти вкладки
  const { pass, pass2, ...contacts } = answers.contacts || {};
  const safe = { ...answers, contacts };
  try { localStorage.setItem(KEY, JSON.stringify({ answers: safe, step })); } catch { /* приватный режим */ }
};

const allQuestions = STEPS.flatMap((s) => s.questions);
const qNumber = (q) => String(allQuestions.indexOf(q) + 1).padStart(2, '0');
const optionOf = (q, v) => q.options?.find((o) => o.v === v);

/* ---------- расчёт стоимости ---------- */
function calcPrice() {
  let sum = 0;
  let mult = 1;

  allQuestions.forEach((q) => {
    const a = answers[q.id];
    if (!a) return;

    const values = Array.isArray(a) ? a : [a];
    values.forEach((v) => {
      const o = optionOf(q, v);
      if (!o) return;
      if (typeof o.price === 'number') sum += o.price;
      if (typeof o.mult === 'number') mult *= o.mult;
    });
  });

  // срок задаёт надбавку: чем ближе дата, тем плотнее график
  const dl = answers.deadline;
  if (dl?.date) mult *= tempo(daysLeft(parse(dl.date))).mult;

  if (!answers.type) sum += 45000;          // пока тип не выбран — считаем от лендинга
  return Math.max(30000, Math.round((sum * mult) / 1000) * 1000);
}

/* ---------- отрисовка шагов ---------- */
const stepperEl = document.getElementById('stepper');

function renderStepper() {
  stepperEl.innerHTML = STEPS.map((s, i) => `
    <li class="stp ${i === step ? 'is-on' : ''} ${i < step ? 'is-done' : ''}">
      <button type="button" class="stp__btn" data-step="${i}" ${i > step ? 'disabled' : ''}>
        <span class="stp__n">${i + 1}</span>
        <span class="stp__t">${s.title}</span>
      </button>
      ${i === step ? `<span class="stp__sub">шаг ${i + 1} из ${STEPS.length}</span>` : ''}
      ${i < step ? `<span class="stp__done">${check()}</span>` : ''}
    </li>`).join('');

  stepperEl.querySelectorAll('[data-step]').forEach((b) => {
    b.addEventListener('click', () => go(Number(b.dataset.step)));
  });
}

function optHTML(q, o) {
  const name = q.id;
  const multi = !!q.multi;
  const cur = answers[q.id];
  const on = multi ? (cur || []).includes(o.v) : cur === o.v;
  const input = `<input class="sr" type="${multi ? 'checkbox' : 'radio'}" name="${name}" value="${o.v}" ${on ? 'checked' : ''}>`;

  if (q.kind === 'tiles') {
    return `<label class="opt opt--tile">${input}<span class="opt__in">
      <span class="opt__ic">${svg(o.ic)}</span>
      <span class="opt__t">${o.t}</span>
      <span class="opt__d">${o.d}</span>
      <span class="opt__mark">${check()}</span>
    </span></label>`;
  }

  if (q.kind === 'checks') {
    return `<label class="opt opt--check">${input}<span class="opt__in">
      <span class="opt__box">${check()}</span>
      <span class="opt__t">${o.t}</span>
    </span></label>`;
  }

  return `<label class="opt opt--chip">${input}<span class="opt__in">
    ${o.ic ? `<span class="opt__ic opt__ic--sm">${svg(o.ic)}</span>` : ''}
    <span class="opt__t">${o.t}</span>
    <span class="opt__mark">${check()}</span>
  </span></label>`;
}

const check = () => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';

function fieldsHTML(q) {
  return `<div class="fields">${q.fields.map((f) => {
    const val = (answers[q.id] || {})[f.id] || '';
    const tag = f.type === 'area'
      ? `<textarea class="field__input" rows="3" name="${f.id}" placeholder="${f.ph}">${val}</textarea>`
      : `<input class="field__input" type="${f.type}" name="${f.id}" placeholder="${f.ph}" value="${val.replace(/"/g, '&quot;')}">`;
    return `<label class="field ${f.type === 'area' ? 'field--wide' : ''}">
      <span class="field__t">${f.t}${f.required ? ' <i>*</i>' : ''}</span>${tag}
    </label>`;
  }).join('')}</div>`;
}

/* ---------- шаг «Контакты» ---------- */

/* сколько займёт работа — от типа проекта, объёма и набора функций */
function duration() {
  const base = { landing: [2, 3], company: [4, 6], shop: [6, 10], service: [8, 14], other: [3, 5] };
  let [lo, hi] = base[answers.type] || base.landing;

  const extra = Math.floor((answers.features || []).length / 3);
  lo += extra; hi += extra + 1;

  if (answers.size === 'l') { lo += 1; hi += 2; }
  if (answers.size === 'xl') { lo += 3; hi += 4; }
  if (answers.texts === 'writer') hi += 1;
  if (answers.media === 'shoot') hi += 1;

  if (hi <= 4) return `${lo}–${hi} ${plural(hi, 'неделя', 'недели', 'недель')}`;

  const ml = Math.max(1, Math.round(lo / 4.3));
  const mh = Math.max(ml + 1, Math.round(hi / 4.3));
  return `${ml}–${mh} ${plural(mh, 'месяц', 'месяца', 'месяцев')}`;
}

/* строки правой панели — короткая выжимка ответов */
function recap() {
  const rows = [];
  const push = (ic, label, value) => value && rows.push({ ic, label, value });

  push(optionOf(allQuestions[0], answers.type)?.ic || 'landing', 'Тип сайта', optionOf(allQuestions[0], answers.type)?.t);
  push('leads', 'Цель', optionOf(allQuestions.find((q) => q.id === 'goal'), answers.goal)?.t);
  push('pages', 'Контент', optionOf(allQuestions.find((q) => q.id === 'size'), answers.size)?.t);

  const fn = (answers.features || []).length;
  push('func', 'Функции', fn ? `${fn} ${plural(fn, 'функция', 'функции', 'функций')}` : '');

  const dl = answers.deadline;
  if (dl?.date || dl?.flexible) {
    const d = dl.date ? parse(dl.date) : null;
    push('clock', 'Сроки',
      `${d ? `Старт: ${d.getDate()} ${MONTHS_IN[d.getMonth()]} ${d.getFullYear()}` : 'Старт: обсудим'}<br>Срок: ${duration()}`);
  }

  return rows;
}

/* надёжность пароля: три обязательных правила + спецсимвол как бонус */
function strength(p) {
  const rules = {
    len:   p.length >= 8,
    case:  /[a-zа-яё]/.test(p) && /[A-ZА-ЯЁ]/.test(p),
    digit: /\d/.test(p),
    sign:  /[^\p{L}\p{N}]/u.test(p)
  };
  const score = Object.values(rules).filter(Boolean).length;
  const levels = ['Слишком простой', 'Слишком простой', 'Простой', 'Хороший', 'Надёжный'];
  return { rules, score, label: p ? levels[score] : 'Введите пароль', ok: rules.len && rules.case && rules.digit };
}

const RULE_TEXT = {
  len: 'от 8 символов',
  case: 'заглавная и строчная буквы',
  digit: 'хотя бы одна цифра',
  sign: 'спецсимвол — !, ?, #, % (желательно)'
};

function meterHTML(p) {
  const s = strength(p);
  return `
    <span class="meter" data-score="${p ? s.score : 0}">
      <span class="meter__bars"><i></i><i></i><i></i><i></i></span>
      <span class="meter__t">${s.label}</span>
    </span>
    <ul class="rules">
      ${Object.keys(RULE_TEXT).map((k) => `<li class="${s.rules[k] ? 'is-ok' : ''}">
        <span class="rules__mark">${check()}</span>${RULE_TEXT[k]}
      </li>`).join('')}
    </ul>`;
}

const eyeIcon = () =>
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.6"/></svg>';

/* совпадение пароля и повтора — подсказка появляется, только когда есть что сравнивать */
function matchHTML(pass, repeat) {
  if (!repeat) return '<span class="match__t">Введите пароль ещё раз, чтобы не ошибиться</span>';

  const same = pass === repeat;
  return `<span class="match__t ${same ? 'is-ok' : 'is-bad'}">
    <span class="match__ic">${same ? check() : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M7 7l10 10M17 7 7 17"/></svg>'}</span>
    ${same ? 'Пароли совпадают' : 'Пароли не совпадают'}
  </span>`;
}

function contactsHTML(q) {
  const a = answers[q.id] || {};
  const val = (k) => String(a[k] || '').replace(/"/g, '&quot;');

  const rows = recap();

  return `
    <p class="q__sub">${q.sub}</p>

    <p class="account">
      <span class="account__ic">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="9" r="3.2"/><path d="M5.5 19.5c1.3-3 3.8-4.5 6.5-4.5s5.2 1.5 6.5 4.5"/></svg>
      </span>
      С помощью этих данных мы создадим вам личный кабинет на сайте
    </p>

    <div class="cf">
      <div class="cf__form">
        <label class="cfield">
          <span class="cfield__t">Ваше имя</span>
          <input class="field__input" type="text" name="name" autocomplete="name" placeholder="Введите ваше имя" value="${val('name')}">
        </label>

        <label class="cfield">
          <span class="cfield__t">E-mail</span>
          <input class="field__input" type="email" name="mail" autocomplete="email" placeholder="Введите e-mail" value="${val('mail')}">
          <span class="cfield__hint">На него мы отправим расчёт и войдёте по нему в кабинет</span>
        </label>

        <div class="cfield">
          <label class="cfield__t" for="pass">Пароль</label>
          <span class="pass">
            <input class="field__input" id="pass" type="password" name="pass" autocomplete="new-password" placeholder="Придумайте пароль" value="${val('pass')}">
            <button type="button" class="pass__eye" data-eye="pass" aria-label="Показать пароль" aria-pressed="false">${eyeIcon()}</button>
          </span>
          <div class="pass__check" id="passCheck">${meterHTML(a.pass || '')}</div>
        </div>

        <div class="cfield">
          <label class="cfield__t" for="pass2">Повторите пароль</label>
          <span class="pass">
            <input class="field__input" id="pass2" type="password" name="pass2" autocomplete="new-password" placeholder="Введите пароль ещё раз" value="${val('pass2')}">
            <button type="button" class="pass__eye" data-eye="pass2" aria-label="Показать пароль" aria-pressed="false">${eyeIcon()}</button>
          </span>
          <div class="match" id="passMatch">${matchHTML(a.pass || '', a.pass2 || '')}</div>
        </div>

        <label class="cfield">
          <span class="cfield__t">Телефон <i>(необязательно)</i></span>
          <span class="phone">
            <span class="phone__code"><span class="flag"></span><b>+7</b></span>
            <input class="field__input" type="tel" name="phone" inputmode="tel" autocomplete="tel" placeholder="(___) ___-__-__" value="${val('phone')}">
          </span>
          <span class="cfield__hint">Удобно для уточняющих вопросов</span>
        </label>

        <label class="cfield">
          <span class="cfield__t">Как с вами связаться?</span>
          <input class="field__input" type="text" name="channel" placeholder="Например: WhatsApp, Telegram, звонок" value="${val('channel')}">
          <span class="cfield__hint">Выберите удобный способ связи</span>
        </label>

        <label class="agree">
          <input type="checkbox" name="consent" class="sr" ${a.consent ? 'checked' : ''}>
          <span class="agree__box">${check()}</span>
          <span class="agree__t">Я согласен на обработку персональных данных<br><a href="index.html#contacts">Политика конфиденциальности</a></span>
        </label>

        <label class="agree">
          <input type="checkbox" name="news" class="sr" ${a.news ? 'checked' : ''}>
          <span class="agree__box">${check()}</span>
          <span class="agree__t">Хочу получать полезные материалы и кейсы на почту</span>
        </label>
      </div>

      <div class="cf__recap">
        <div class="cf__recap-head">
          <p class="cf__recap-h">Ваш проект</p>
          <button type="button" class="cf__edit" data-goto="0">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m4 20 1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4 1Z"/></svg>
            изменить ответы
          </button>
        </div>

        <ul class="recap">
          ${rows.map((r) => `<li>
            <span class="recap__ic">${svg(r.ic)}</span>
            <div><span class="recap__label">${r.label}</span><p class="recap__val">${r.value}</p></div>
          </li>`).join('') || '<li class="recap__empty">Вернитесь на предыдущие шаги — здесь появится сводка.</li>'}
        </ul>

        <div class="cf__foot">
          <p class="hint">
            <span class="hint__ic">${svg('spark')}</span>
            Расчёт стоимости, план работ и рекомендации мы отправим вам в течение 15 минут.
          </p>
        </div>
      </div>
    </div>`;
}

/* ---------- шаг «Сроки»: выбор даты ---------- */
let calView = null;   // какой месяц показан

function dateHTML(q) {
  const a = answers[q.id] || {};
  const picked = a.date ? parse(a.date) : null;

  if (!calView) calView = new Date((picked || midnight).getFullYear(), (picked || midnight).getMonth(), 1);

  const y = calView.getFullYear();
  const m = calView.getMonth();
  const shift = (new Date(y, m, 1).getDay() + 6) % 7;
  const start = new Date(y, m, 1 - shift);
  const cells = Math.ceil((shift + new Date(y, m + 1, 0).getDate()) / 7) * 7;

  let days = '';
  for (let i = 0; i < cells; i++) {
    const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    const out = d.getMonth() !== m;
    const past = d < midnight;
    const weekend = d.getDay() === 0 || d.getDay() === 6;
    const on = picked && key(d) === key(picked);

    days += `<button type="button" class="day2 ${out ? 'is-out' : ''} ${past ? 'is-past' : ''} ${weekend ? 'is-weekend' : ''} ${on ? 'is-picked' : ''}"
      data-day="${key(d)}" ${past || out ? 'disabled' : ''}
      aria-label="${d.getDate()} ${MONTHS_IN[d.getMonth()]} ${d.getFullYear()}">${d.getDate()}</button>`;
  }

  const prevOff = calView <= new Date(midnight.getFullYear(), midnight.getMonth(), 1);

  /* правая колонка — что выбрано */
  let info;
  if (picked) {
    const left = daysLeft(picked);
    const tp = tempo(left);
    info = `
      <p class="summary__label">Выбранная дата</p>
      <p class="dp__date">${picked.getDate()} ${MONTHS_IN[picked.getMonth()]} ${picked.getFullYear()}</p>
      <p class="dp__dow">${DOW[picked.getDay()]}</p>
      <div class="dp__card">
        <span class="dp__card-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M8 3.5v3M16 3.5v3"/></svg></span>
        <div>
          <b>Осталось ~${left} ${plural(left, 'день', 'дня', 'дней')}</b>
          <p>${tp.d}</p>
        </div>
      </div>`;
  } else if (a.flexible) {
    info = `
      <p class="summary__label">Выбранная дата</p>
      <p class="dp__date dp__date--soft">Дата гибкая</p>
      <p class="dp__dow">Определим вместе</p>
      <div class="dp__card">
        <span class="dp__card-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="8.2"/><path d="M12 7.5V12l3 2"/></svg></span>
        <div>
          <b>Срок обсудим</b>
          <p>Предложим график после разбора брифа</p>
        </div>
      </div>`;
  } else {
    info = `
      <p class="summary__label">Выбранная дата</p>
      <p class="dp__date dp__date--soft">Не выбрана</p>
      <p class="dp__dow">Отметьте день в календаре</p>`;
  }

  return `
    <p class="q__sub">${q.sub}</p>

    <div class="dp">
      <div class="dp__cal">
        <p class="dp__h">Выберите дату</p>

        <div class="cal2__bar">
          <span class="cal2__title">${MONTHS[m]} ${y}</span>
          <span class="cal2__navs">
            <button type="button" class="cal2__nav" data-cal="-1" ${prevOff ? 'disabled' : ''} aria-label="Предыдущий месяц">←</button>
            <button type="button" class="cal2__nav" data-cal="1" aria-label="Следующий месяц">→</button>
          </span>
        </div>

        <div class="cal2__week"><span>Пн</span><span>Вт</span><span>Ср</span><span>Чт</span><span>Пт</span><span>Сб</span><span>Вс</span></div>
        <div class="cal2__days">${days}</div>
      </div>

      <div class="dp__info">
        ${info}
        <button type="button" class="btn btn--ghost btn--wide ${a.flexible ? 'is-on' : ''}" data-flex>
          <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="8.2"/><path d="M12 7.5V12l3 2"/></svg>
          Не знаю точную дату
        </button>
        <p class="dp__note">Обсудим оптимальный срок<br>после заполнения брифа</p>
      </div>
    </div>

    <p class="hint hint--wide">
      <span class="hint__ic"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5 13.8 8 19 9.8 13.8 11.6 12 17l-1.8-5.4L5 9.8 10.2 8 12 2.5ZM18.5 15l.8 2.3 2.2.8-2.2.8-.8 2.3-.8-2.3-2.2-.8 2.2-.8.8-2.3Z"/></svg></span>
      Мы подстроим процесс под ваш дедлайн и заранее предупредим,<br>если срок требует усиленного планирования.
    </p>`;
}

const plural = (n, one, few, many) => {
  const a = Math.abs(n) % 100;
  const b = a % 10;
  if (a > 10 && a < 20) return many;
  if (b > 1 && b < 5) return few;
  return b === 1 ? one : many;
};

const formEl = document.getElementById('form');

function renderForm() {
  formEl.innerHTML = STEPS[step].questions.map((q) => {
    let body;
    const solo = q.kind === 'date' || q.kind === 'contacts';

    if (q.kind === 'fields') body = fieldsHTML(q);
    else if (q.kind === 'date') body = dateHTML(q);
    else if (q.kind === 'contacts') body = contactsHTML(q);
    else body = `<div class="opts opts--${q.kind}">${q.options.map((o) => optHTML(q, o)).join('')}</div>`;

    const help = q.kind === 'fields'
      ? ''
      : `<span class="q__help ${solo ? 'q__help--inline' : ''}">
          ${solo ? '' : `<span class="q__help-ic">?</span>${q.helpText || 'Не знаете, что выбрать?'}`}
          <a href="consult.html">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20.5 11.5a7.5 7.5 0 0 1-7.5 7.5H7.6L3.5 21.8l1.1-4A7.5 7.5 0 1 1 20.5 11.5Z"/></svg>
            Помочь с выбором
          </a>
        </span>`;

    return `<fieldset class="q" data-q="${q.id}">
      <legend class="q__h"><b>${qNumber(q)}.</b> ${q.label} ${solo ? help : ''}</legend>
      ${body}
      ${solo ? '' : help}
    </fieldset>`;
  }).join('');

  const last = step === STEPS.length - 1;
  document.getElementById('next').innerHTML = last
    ? 'отправить расчёт <span class="arrow">→</span>'
    : `далее — ${STEPS[step + 1].title.toLowerCase()} <span class="arrow">→</span>`;

  const prevBtn = document.getElementById('prev');
  prevBtn.hidden = step === 0;
  if (step > 0) prevBtn.innerHTML = `<span class="arrow arrow--back">←</span> назад — ${STEPS[step - 1].title.toLowerCase()}`;
}

/* ---------- сводка справа ---------- */
const pickedEl = document.getElementById('picked');
const priceEl = document.getElementById('price');

const stepOf = (q) => STEPS.findIndex((s) => s.questions.includes(q));

function renderSummary() {
  const rows = allQuestions.filter((q) => q.summary).map((q) => {
    const a = answers[q.id];
    if (!a || (Array.isArray(a) && !a.length)) return '';

    const edit = `<button type="button" class="picked__edit" data-goto="${stepOf(q)}">изменить</button>`;

    if (q.kind === 'date') {
      if (!a.date && !a.flexible) return '';
      const text = a.date
        ? `${parse(a.date).getDate()} ${MONTHS_IN[parse(a.date).getMonth()]} ${parse(a.date).getFullYear()}`
        : 'дата гибкая';
      return `<div class="picked__row">
        <p class="summary__label">${q.summary}</p>
        <div class="picked__vals picked__vals--single">
          <span class="picked__one">
            <span class="picked__ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M8 3.5v3M16 3.5v3"/></svg></span>
            ${text}
          </span>${edit}
        </div>
      </div>`;
    }

    const values = (Array.isArray(a) ? a : [a]).map((v) => optionOf(q, v)).filter(Boolean);
    if (!values.length) return '';
    const single = !q.multi;

    return `<div class="picked__row">
      <p class="summary__label">${q.summary}</p>
      <div class="picked__vals ${single ? 'picked__vals--single' : ''}">
        ${values.map((o) => single
          ? `<span class="picked__one">${o.ic ? `<span class="picked__ic">${svg(o.ic)}</span>` : ''}${o.t}</span>`
          : `<span class="picked__tag">${o.t}</span>`).join('')}${edit}
      </div>
    </div>`;
  }).join('');

  pickedEl.innerHTML = rows || '<p class="picked__empty">Ответьте на первый вопрос — здесь появится состав проекта и расчёт.</p>';
  priceEl.textContent = calcPrice().toLocaleString('ru-RU');
}

pickedEl.addEventListener('click', (e) => {
  const b = e.target.closest('[data-goto]');
  if (b) go(Number(b.dataset.goto));
});

/* ---------- навигация ---------- */
const noteEl = document.getElementById('note');

function showNote(text) {
  noteEl.textContent = text;
  noteEl.hidden = false;
}
const clearNote = () => { noteEl.hidden = true; };

function validStep() {
  for (const q of STEPS[step].questions) {
    if (q.kind === 'fields') {
      const v = answers[q.id] || {};
      const miss = q.fields.find((f) => f.required && !String(v[f.id] || '').trim());
      if (miss) { showNote(`Заполните поле «${miss.t}» — без него не получится прислать расчёт.`); return false; }
      if (v.mail && !/^[^@\s]+@[^@\s.]+\.[^@\s]+$/.test(v.mail.trim())) {
        showNote('Проверьте e-mail: похоже, в адресе опечатка.'); return false;
      }
      continue;
    }
    if (q.kind === 'contacts') {
      const a = answers[q.id] || {};
      const bad = (text, name) => {
        showNote(text);
        formEl.querySelector(`[name="${name}"]`)?.focus();
      };
      if (!String(a.name || '').trim()) { bad('Укажите, как к вам обращаться.', 'name'); return false; }
      if (!/^[^@\s]+@[^@\s.]+\.[^@\s]+$/.test(String(a.mail || '').trim())) { bad('Проверьте e-mail: похоже, в адресе опечатка.', 'mail'); return false; }

      const pw = strength(String(a.pass || ''));
      if (!a.pass) { bad('Придумайте пароль — по нему вы войдёте в личный кабинет.', 'pass'); return false; }
      if (!pw.ok) {
        const miss = Object.keys(RULE_TEXT).filter((k) => k !== 'sign' && !pw.rules[k]).map((k) => RULE_TEXT[k]);
        bad(`Пароль слишком простой. Не хватает: ${miss.join(', ')}.`, 'pass');
        return false;
      }
      if (a.pass !== a.pass2) { bad('Пароли не совпадают — проверьте повтор.', 'pass2'); return false; }

      if (!a.consent) { bad('Отметьте согласие на обработку персональных данных — без него мы не можем принять заявку.', 'consent'); return false; }
      continue;
    }
    if (q.kind === 'date') {
      const a = answers[q.id];
      if (!a || (!a.date && !a.flexible)) {
        showNote('Отметьте дату запуска или нажмите «Не знаю точную дату».');
        formEl.querySelector(`[data-q="${q.id}"]`)?.classList.add('is-missing');
        return false;
      }
      continue;
    }
    if (q.required && !answers[q.id]) {
      showNote(`Выберите вариант в вопросе ${qNumber(q)} — «${q.label}»`);
      formEl.querySelector(`[data-q="${q.id}"]`)?.classList.add('is-missing');
      return false;
    }
  }
  return true;
}

function go(i, scroll = true) {
  step = Math.max(0, Math.min(i, STEPS.length - 1));
  clearNote();
  renderStepper();
  renderForm();
  renderSummary();
  store();
  if (scroll) window.scrollTo({ top: formEl.offsetTop - 190, behavior: 'smooth' });
}

document.getElementById('next').addEventListener('click', () => {
  if (!validStep()) return;
  if (step === STEPS.length - 1) return submit();
  go(step + 1);
});

document.getElementById('prev').addEventListener('click', () => go(step - 1));

document.getElementById('save').addEventListener('click', () => {
  store();
  showNote('Ответы сохранены в этом браузере — вернётесь и продолжите с этого шага.');
  setTimeout(() => { location.href = 'index.html'; }, 1200);
});

/* ---------- ввод ---------- */
formEl.addEventListener('change', (e) => {
  const el = e.target;
  const q = STEPS[step].questions.find((x) => x.id === el.closest('.q')?.dataset.q);
  if (!q) return;

  el.closest('.q').classList.remove('is-missing');
  clearNote();

  if (q.kind === 'fields' || q.kind === 'contacts') {
    const v = el.type === 'checkbox' ? el.checked : el.value;
    answers[q.id] = { ...(answers[q.id] || {}), [el.name]: v };
  } else if (q.multi) {
    answers[q.id] = [...formEl.querySelectorAll(`input[name="${q.id}"]:checked`)].map((i) => i.value);
  } else {
    answers[q.id] = el.value;
  }

  renderSummary();
  store();
});

/* календарь шага «Сроки» */
formEl.addEventListener('click', (e) => {
  const goto = e.target.closest('[data-goto]');
  if (goto) return go(Number(goto.dataset.goto));

  const eye = e.target.closest('[data-eye]');
  if (eye) {
    const input = document.getElementById(eye.dataset.eye);
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    eye.setAttribute('aria-pressed', String(show));
    eye.setAttribute('aria-label', show ? 'Скрыть пароль' : 'Показать пароль');
    eye.classList.toggle('is-on', show);
    return;
  }

  const nav = e.target.closest('[data-cal]');
  if (nav) {
    calView = new Date(calView.getFullYear(), calView.getMonth() + Number(nav.dataset.cal), 1);
    return renderForm();
  }

  const day = e.target.closest('[data-day]');
  if (day && !day.disabled) {
    answers.deadline = { date: day.dataset.day };
    clearNote();
    formEl.querySelector('[data-q="deadline"]')?.classList.remove('is-missing');
    renderForm();
    renderSummary();
    return store();
  }

  if (e.target.closest('[data-flex]')) {
    answers.deadline = { flexible: true };
    clearNote();
    formEl.querySelector('[data-q="deadline"]')?.classList.remove('is-missing');
    renderForm();
    renderSummary();
    store();
  }
});

formEl.addEventListener('input', (e) => {
  const el = e.target;
  if (!el.classList.contains('field__input')) return;

  if (el.name === 'phone') el.value = maskPhone(el.value);

  if (el.name === 'pass' || el.name === 'pass2') {
    const pass = document.getElementById('pass')?.value || '';
    const pass2 = document.getElementById('pass2')?.value || '';

    if (el.name === 'pass') {
      const box = document.getElementById('passCheck');
      if (box) box.innerHTML = meterHTML(pass);
    }

    const m = document.getElementById('passMatch');
    if (m) m.innerHTML = matchHTML(pass, pass2);
  }

  const q = STEPS[step].questions.find((x) => x.id === el.closest('.q')?.dataset.q);
  if (q) answers[q.id] = { ...(answers[q.id] || {}), [el.name]: el.value };
  clearNote();
  store();
});

/* +7 (999) 000-00-00 */
function maskPhone(raw) {
  const d = raw.replace(/\D/g, '').replace(/^[78]/, '').slice(0, 10);
  if (!d) return '';
  const p = [d.slice(0, 3), d.slice(3, 6), d.slice(6, 8), d.slice(8, 10)];
  let out = `(${p[0]}`;
  if (d.length > 3) out += `) ${p[1]}`;
  if (d.length > 6) out += `-${p[2]}`;
  if (d.length > 8) out += `-${p[3]}`;
  return out;
}

/* ---------- «что входит в эту цену?» ---------- */
const incl = document.getElementById('includes');
const whatFor = document.getElementById('whatFor');
whatFor.addEventListener('click', () => {
  const open = incl.classList.toggle('is-hidden');
  whatFor.setAttribute('aria-expanded', String(!open));
});

/* ---------- отправка ---------- */
function submit() {
  const name = (answers.contacts?.name || '').trim();
  const mail = (answers.contacts?.mail || '').trim();
  const price = calcPrice().toLocaleString('ru-RU');

  // регистрация состоялась — в шапке появляется вкладка кабинета
  saveAccount({ name, mail, at: Date.now() });

  // снимок проекта для личного кабинета: ответы отсюда больше не понадобятся
  const typeTitle = optionOf(allQuestions[0], answers.type)?.t || 'Сайт';
  const start = answers.deadline?.date ? parse(answers.deadline.date) : null;
  const stamp = start || new Date();

  try {
    localStorage.setItem('egor-project', JSON.stringify({
      title: `${typeTitle} для вашего бизнеса`,
      id: `${String(stamp.getFullYear()).slice(2)}${String(stamp.getMonth() + 1).padStart(2, '0')}${String(stamp.getDate()).padStart(2, '0')}`,
      type: typeTitle,
      goal: optionOf(allQuestions.find((q) => q.id === 'goal'), answers.goal)?.t || '—',
      size: optionOf(allQuestions.find((q) => q.id === 'size'), answers.size)?.t || '—',
      features: (answers.features || []).length,
      start: start ? `${start.getDate()} ${MONTHS_IN[start.getMonth()]} ${start.getFullYear()}` : 'обсуждается',
      duration: duration(),
      price: calcPrice()
    }));
  } catch { /* приватный режим */ }

  document.querySelector('.cons').innerHTML = `
    <div class="done">
      <span class="done__ic">${check()}</span>
      <h2 class="h-sec">Заявка отправлена</h2>
      <p class="lead">
        ${name ? name + ', с' : 'С'}пасибо! Расчёт на сумму от ${price} ₽ ушёл в работу.<br>
        Я изучу ответы и вернусь с предложением в течение 24 часов.
      </p>
      <div class="done__actions">
        <a class="btn btn--primary" href="account.html">перейти в личный кабинет <span class="arrow">→</span></a>
        <a class="btn btn--ghost" href="consult.html">записаться на созвон</a>
      </div>
    </div>`;

  try { localStorage.removeItem(KEY); } catch { /* приватный режим */ }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------- старт ---------- */
// рассылка предлагается включённой, согласие на обработку данных — только вручную
if (!answers.contacts) answers.contacts = { news: true };

go(step, false);
