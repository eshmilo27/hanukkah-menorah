import { currentNight, defaultYear, nightDate } from './calendar.mjs';

const $ = selector => document.querySelector(selector);
const svgNS = 'http://www.w3.org/2000/svg';
const dateFormat = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', timeZone: 'UTC' });
const longDateFormat = new Intl.DateTimeFormat('en', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const names = ['ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT'];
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
  $('#menorah-image-desc').textContent = `${selectedNight} of eight holiday candles lit, plus the raised shamash helper candle.`;
}

function render() {
  const actualNight = currentNight(new Date(), year);
  displayedCurrentNight = actualNight;
  $('#year').textContent = year;
  $('#prev-year').disabled = year <= 1900;
  $('#next-year').disabled = year >= 2100;
  $('#stage-label').textContent = `NIGHT ${names[selectedNight - 1]}`;
  $('#candle-count').textContent = `${selectedNight} ${selectedNight === 1 ? 'CANDLE' : 'CANDLES'} + THE SHAMASH`;
  $('#date-range').textContent = `${dateFormat.format(nightDate(year, 1))} – ${dateFormat.format(nightDate(year, 8))}, ${year}`;
  const context = actualNight === selectedNight ? ' · Today’s approximate night' : followingToday ? ' · Upcoming celebration preview' : '';
  $('#selection-description').textContent = `${longDateFormat.format(nightDate(year, selectedNight))} evening${context}`;
  const nights = $('#nights');
  nights.replaceChildren();
  for (let night = 1; night <= 8; night++) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'night';
    button.setAttribute('aria-pressed', String(night === selectedNight));
    button.setAttribute('aria-label', `Night ${night}, ${longDateFormat.format(nightDate(year, night))} evening`);
    const number = document.createElement('span');
    number.textContent = String(night).padStart(2, '0');
    const date = document.createElement('small');
    date.textContent = dateFormat.format(nightDate(year, night));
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
// Refresh the automatic selection if the page remains open across the boundary.
setInterval(() => {
  const now = new Date();
  const newYear = defaultYear(now);
  const newNight = currentNight(now, newYear) ?? 1;
  if (followingToday && (year !== newYear || selectedNight !== newNight || displayedCurrentNight !== currentNight(now, newYear))) selectToday();
}, 60000);
render();
