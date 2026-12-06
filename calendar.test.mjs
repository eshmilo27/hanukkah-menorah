import test from 'node:test';
import assert from 'node:assert/strict';
import { currentNight, defaultYear, firstNight, nightDate } from './calendar.mjs';

const iso = date => date.toISOString().slice(0, 10);

test('finds first evenings across different Hebrew year lengths', () => {
  assert.equal(iso(firstNight(2023)), '2023-12-07');
  assert.equal(iso(firstNight(2024)), '2024-12-25');
  assert.equal(iso(firstNight(2025)), '2025-12-14');
  assert.equal(iso(firstNight(2026)), '2026-12-04');
  assert.equal(iso(firstNight(2030)), '2030-12-20');
});

test('each evening has the corresponding night, including the final day', () => {
  for (let night = 1; night <= 8; night++) {
    const date = nightDate(2026, night);
    const local = new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(), 18);
    assert.equal(currentNight(local, 2026), night);
    local.setDate(local.getDate() + 1);
    local.setHours(17, 59);
    assert.equal(currentNight(local, 2026), night);
  }
  assert.equal(currentNight(new Date(2026, 11, 4, 17, 59), 2026), null);
  assert.equal(currentNight(new Date(2026, 11, 12, 18), 2026), null);
});

test('previews the next celebration after the eighth night', () => {
  assert.equal(defaultYear(new Date(2026, 11, 12, 17, 59)), 2026);
  assert.equal(defaultYear(new Date(2026, 11, 12, 18)), 2027);
  assert.equal(defaultYear(new Date(2027, 0, 1, 12)), 2027);
  assert.throws(() => nightDate(2026, 0), RangeError);
  assert.throws(() => nightDate(2026, 9), RangeError);
});
