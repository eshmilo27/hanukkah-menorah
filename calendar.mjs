const hebrewDate = new Intl.DateTimeFormat('en-u-ca-hebrew', {
  day: 'numeric',
  month: 'long',
  timeZone: 'UTC',
});

const DAY = 24 * 60 * 60 * 1000;

// The civil date of 25 Kislev is the day after the first evening.
export function firstNight(year) {
  for (let time = Date.UTC(year, 10, 15); time < Date.UTC(year + 1, 0, 2); time += DAY) {
    const parts = hebrewDate.formatToParts(new Date(time));
    if (parts.find(part => part.type === 'month')?.value === 'Kislev' &&
        parts.find(part => part.type === 'day')?.value === '25') {
      return new Date(time - DAY);
    }
  }
  throw new RangeError(`Could not find Hanukkah in ${year}`);
}

export function nightDate(year, night) {
  if (!Number.isInteger(night) || night < 1 || night > 8) {
    throw new RangeError('Night must be between 1 and 8');
  }
  return new Date(firstNight(year).getTime() + (night - 1) * DAY);
}

// Approximate sunset as 6 p.m. in the device's local time zone.
export function currentNight(now, year) {
  const civilDate = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const eveningDate = civilDate - (now.getHours() < 18 ? DAY : 0);
  const night = Math.floor((eveningDate - firstNight(year).getTime()) / DAY) + 1;
  return night >= 1 && night <= 8 ? night : null;
}

export function defaultYear(now) {
  const year = now.getFullYear();
  const lastEvening = nightDate(year, 8).getTime();
  const civilDate = Date.UTC(year, now.getMonth(), now.getDate());
  const eveningDate = civilDate - (now.getHours() < 18 ? DAY : 0);
  return eveningDate > lastEvening ? year + 1 : year;
}
