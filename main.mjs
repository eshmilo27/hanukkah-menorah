import { currentNight, defaultYear, nightDate } from './calendar.mjs';
import { formatDate, getMessages } from './i18n.mjs';

const $ = selector => document.querySelector(selector);
const svgNS = 'http://www.w3.org/2000/svg';
let language = 'en';
let year = defaultYear(new Date());
let selectedNight = currentNight(new Date(), year) ?? 1;
let followingToday = true;
let displayedCurrentNight;

function svgElement(name, attributes) {
  const element = document.createElementNS(svgNS, name);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
  return element;
}

function renderCandles() {
  const group = $('#candles');
  group.replaceChildren();
  const positions = [90, 162, 234, 306, 380, 454, 526, 598, 670];
  positions.forEach((x, index) => {
    const shamash = index === 4;
    const holidayPosition = index < 4 ? 8 - index : 9 - index;
    const lit = shamash || holidayPosition <= selectedNight;
    const top = shamash ? 86 : 123;
    if (lit) {
      group.append(svgElement('circle', { cx: x, cy: top - 19, r: 44, fill: 'url(#glow)' }));
      group.append(svgElement('path', { d: `M${x} ${top - 35} C${x - 11} ${top - 22} ${x - 9} ${top - 12} ${x} ${top - 10} C${x + 9} ${top - 12} ${x + 11} ${top - 22} ${x} ${top - 35}Z`, fill: '#f5b75c' }));
      group.append(svgElement('path', { d: `M${x} ${top - 25} C${x - 5} ${top - 17} ${x - 4} ${top - 12} ${x} ${top - 11} C${x + 4} ${top - 12} ${x + 5} ${top - 17} ${x} ${top - 25}Z`, fill: '#fff2bd' }));
    }
    group.append(svgElement('path', { d: `M${x} ${top - 10}v9`, stroke: '#4b3b38', 'stroke-width': 2 }));
    group.append(svgElement('rect', { x: x - 8, y: top, width: 16, height: shamash ? 79 : 85, rx: 4, fill: shamash ? 'url(#gold)' : 'url(#wax)' }));
    group.append(svgElement('path', { d: `M${x - 15} ${shamash ? 165 : 208} h30 l-5 10 h-20z`, fill: 'url(#gold)' }));
  });
  $('#menorah-image-desc').textContent = getMessages(language).description(selectedNight);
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
