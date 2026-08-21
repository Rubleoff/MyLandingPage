/* ================= бронирование консультации ================= */

const MONTHS = ['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'];
const MONTHS_IN = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const SLOTS = ['10:00', '11:00', '13:00', '15:00', '17:00'];

const today = new Date();
today.setHours(0, 0, 0, 0);

let view = new Date(today.getFullYear(), today.getMonth(), 1);
let picked = null;   // выбранная дата
let slot = null;     // выбранное время

const daysEl = document.getElementById('calDays');
const monthEl = document.getElementById('calMonth');
const slotsEl = document.getElementById('slots');
const slotsLabel = document.getElementById('slotsLabel');
const noteEl = document.getElementById('bookNote');

const iso = (d) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
const isWeekend = (d) => d.getDay() === 0 || d.getDay() === 6;
const bookable = (d) => d >= today && !isWeekend(d);

/* ---------- выпадающий список месяцев: 6 ближайших ---------- */
function renderMonths() {
  const opts = [];
  for (let i = 0; i < 6; i++) {
    const d = new Date(today.getFullYear(), today.getMonth() + i, 1);
    opts.push(`<option value="${d.getFullYear()}-${d.getMonth()}">${MONTHS[d.getMonth()]} ${d.getFullYear()}</option>`);
  }
  monthEl.innerHTML = opts.join('');
  monthEl.value = `${view.getFullYear()}-${view.getMonth()}`;
}

/* ---------- сетка дней ---------- */
function renderDays() {
  const y = view.getFullYear();
  const m = view.getMonth();

  const first = new Date(y, m, 1);
  const shift = (first.getDay() + 6) % 7;         // понедельник — первый
  const start = new Date(y, m, 1 - shift);

  const inMonth = new Date(y, m + 1, 0).getDate();
  const cells = Math.ceil((shift + inMonth) / 7) * 7;

  let html = '';
  for (let i = 0; i < cells; i++) {
    const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    const out = d.getMonth() !== m;
    const free = bookable(d) && !out;
    const isToday = iso(d) === iso(today);
    const isPicked = picked && iso(d) === iso(picked);

    html += `<button type="button" class="day
      ${out ? 'is-out' : ''}
      ${free ? '' : 'is-off'}
      ${isToday ? 'is-today' : ''}
      ${isPicked ? 'is-picked' : ''}"
      data-date="${d.getFullYear()}-${d.getMonth()}-${d.getDate()}"
      ${free ? '' : 'disabled'}
      aria-label="${d.getDate()} ${MONTHS_IN[d.getMonth()]}">${d.getDate()}</button>`;
  }

  daysEl.innerHTML = html;

  const firstOfView = new Date(today.getFullYear(), today.getMonth(), 1);
  document.getElementById('calPrev').disabled = view <= firstOfView;
  const lastOfRange = new Date(today.getFullYear(), today.getMonth() + 5, 1);
  document.getElementById('calNext').disabled = view >= lastOfRange;
}

/* ---------- слоты времени ---------- */
function renderSlots() {
  if (!picked) {
    slotsLabel.textContent = 'Выберите дату в календаре';
    slotsEl.innerHTML = '';
    return;
  }

  slotsLabel.textContent = `Доступное время на ${picked.getDate()} ${MONTHS_IN[picked.getMonth()]}`;

  // по пятницам вечерние слоты заняты — расписание живое, а не декоративное
  const free = picked.getDay() === 5 ? SLOTS.slice(0, 3) : SLOTS;

  slotsEl.innerHTML = SLOTS.map((s) => {
    const open = free.includes(s);
    return `<button type="button" class="slot ${slot === s ? 'is-on' : ''} ${open ? '' : 'is-off'}"
      data-slot="${s}" ${open ? '' : 'disabled'}>${s}</button>`;
  }).join('');
}

/* ---------- события ---------- */
daysEl.addEventListener('click', (e) => {
  const b = e.target.closest('.day');
  if (!b || b.disabled) return;

  const [y, m, d] = b.dataset.date.split('-').map(Number);
  picked = new Date(y, m, d);
  slot = null;
  noteEl.hidden = true;
  renderDays();
  renderSlots();
});

slotsEl.addEventListener('click', (e) => {
  const b = e.target.closest('.slot');
  if (!b || b.disabled) return;
  slot = b.dataset.slot;
  noteEl.hidden = true;
  renderSlots();
});

monthEl.addEventListener('change', () => {
  const [y, m] = monthEl.value.split('-').map(Number);
  view = new Date(y, m, 1);
  renderDays();
});

document.getElementById('calPrev').addEventListener('click', () => {
  view = new Date(view.getFullYear(), view.getMonth() - 1, 1);
  renderMonths();
  renderDays();
});

document.getElementById('calNext').addEventListener('click', () => {
  view = new Date(view.getFullYear(), view.getMonth() + 1, 1);
  renderMonths();
  renderDays();
});

/* ---------- бронирование ---------- */
const form = document.getElementById('bookForm');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nameInput = form.querySelector('[name="name"]');
  const mailInput = form.querySelector('[name="mail"]');
  const name = nameInput.value.trim();
  const mail = mailInput.value.trim();

  const fail = (text, el) => {
    noteEl.textContent = text;
    noteEl.hidden = false;
    el?.focus();
  };

  if (!picked) return fail('Выберите дату в календаре — без неё бронь не создать.');
  if (!slot) return fail('Выберите время консультации.');
  if (!name) return fail('Укажите, как к вам обращаться.', nameInput);
  if (!/^[^@\s]+@[^@\s.]+\.[^@\s]+$/.test(mail)) return fail('Проверьте e-mail: похоже, в адресе опечатка.', mailInput);

  document.getElementById('booking').innerHTML = `
    <div class="booked">
      <span class="booked__ic">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>
      </span>
      <h2 class="booking__h">Консультация забронирована</h2>
      <p class="booking__p">${name}, ждём вас <b>${picked.getDate()} ${MONTHS_IN[picked.getMonth()]} в ${slot}</b>.<br>
      Ссылка на Google Meet придёт на ${mail}.</p>

      <dl class="booked__meta">
        <div><dt>Дата</dt><dd>${picked.getDate()} ${MONTHS_IN[picked.getMonth()]} ${picked.getFullYear()}</dd></div>
        <div><dt>Время</dt><dd>${slot} — ${Number(slot.split(':')[0]) }:30 (30 минут)</dd></div>
        <div><dt>Формат</dt><dd>Google Meet, ссылка на почте</dd></div>
      </dl>

      <a class="btn btn--primary btn--wide" href="constructor.html">пока заполнить конструктор <span class="arrow">→</span></a>
      <a class="btn btn--ghost btn--wide" href="index.html">вернуться на главную</a>
    </div>`;
});

/* ---------- старт ---------- */
renderMonths();
renderDays();
renderSlots();
