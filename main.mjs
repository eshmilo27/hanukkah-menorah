import { currentNight, defaultYear, nightDate } from './calendar.mjs';
import { formatDate, getMessages } from './i18n.mjs';
import { candleStates } from './candles.mjs';

const $ = selector => document.querySelector(selector);
let language = 'en';
let year = defaultYear(new Date());
let selectedNight = currentNight(new Date(), year) ?? 1;
let followingToday = true;
let displayedCurrentNight;

function renderCandles() {
  const group3d = $('#candles-3d');
  group3d.replaceChildren();
  candleStates(selectedNight).forEach(({ x, shamash, lit }) => {
    const top = shamash ? 86 : 123;
    const candle = document.createElement('div');
    candle.className = `candle-3d${shamash ? ' shamash-3d' : ''}`;
    candle.style.left = `${x / 760 * 100}%`;
    candle.style.top = `${top / 390 * 100}%`;
    candle.dataset.lit = String(lit);
    candle.dataset.shamash = String(shamash);
    const wax = document.createElement('div');
    wax.className = 'wax-3d';
    for (let face = 0; face < 12; face++) {
      const side = document.createElement('span');
      side.className = 'wax-face';
      side.style.setProperty('--face', face);
      wax.append(side);
    }
    const cap = document.createElement('span');
    cap.className = 'wax-cap';
    wax.append(cap);
    const holder = document.createElement('span');
    holder.className = 'holder-3d';
    const wick = document.createElement('span');
    wick.className = 'wick-3d';
    candle.append(holder, wax, wick);
    if (lit) {
      const flame = document.createElement('span');
      flame.className = 'flame-3d';
      candle.append(flame);
    }
    group3d.append(candle);
  });
  const text = getMessages(language);
  $('#menorah-3d').setAttribute('aria-label', `${text.imageTitle}. ${text.description(selectedNight)}`);
}

function render() {
  const text = getMessages(language);
  const actualNight = currentNight(new Date(), year);
  displayedCurrentNight = actualNight;
  $('#year').textContent = year;
  $('#prev-year').disabled = year <= 1900;
  $('#next-year').disabled = year >= 2100;
  $('#stage-label').textContent = text.stage(selectedNight);
  $('#candle-count').textContent = text.count(selectedNight);
  $('#date-range').textContent = text.range(formatDate(language, nightDate(year, 1)), formatDate(language, nightDate(year, 8)), year);
  const context = actualNight === selectedNight ? ` · ${text.today}` : followingToday ? ` · ${text.upcoming}` : '';
  $('#selection-description').textContent = `${text.evening(formatDate(language, nightDate(year, selectedNight), true))}${context}`;
  const nights = $('#nights');
  nights.replaceChildren();
  for (let night = 1; night <= 8; night++) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'night';
    button.setAttribute('aria-pressed', String(night === selectedNight));
    button.setAttribute('aria-label', text.nightLabel(night, formatDate(language, nightDate(year, night), true)));
    const number = document.createElement('span');
    number.textContent = String(night).padStart(2, '0');
    const date = document.createElement('small');
    date.textContent = formatDate(language, nightDate(year, night));
    button.append(number, date);
    button.addEventListener('click', () => { selectedNight = night; followingToday = false; render(); $('#nights').children[night - 1].focus(); });
    nights.append(button);
  }
  $('#today').hidden = followingToday;
  renderCandles();
}

function selectToday() {
  const now = new Date();
  year = defaultYear(now);
  selectedNight = currentNight(now, year) ?? 1;
  followingToday = true;
  render();
}

for (const [selector, delta] of [['#prev-year', -1], ['#next-year', 1]]) {
  $(selector).addEventListener('click', () => { year += delta; followingToday = false; render(); });
}
$('#today').addEventListener('click', selectToday);
$('#language').addEventListener('change', event => {
  language = event.target.value;
  const text = getMessages(language);
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'he' ? 'rtl' : 'ltr';
  document.title = text.title;
  document.querySelectorAll('[data-i18n]').forEach(element => {
    element.textContent = text[element.dataset.i18n];
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(element => {
    element.setAttribute('aria-label', text[element.dataset.i18nAria]);
  });
  $('#language').setAttribute('aria-label', text.language);
  render();
});
// Refresh the automatic selection if the page remains open across the boundary.
setInterval(() => {
  const now = new Date();
  const newYear = defaultYear(now);
  const newNight = currentNight(now, newYear) ?? 1;
  if (followingToday && (year !== newYear || selectedNight !== newNight || displayedCurrentNight !== currentNight(now, newYear))) selectToday();
}, 60000);
render();
