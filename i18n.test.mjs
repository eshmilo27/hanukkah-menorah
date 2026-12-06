import test from 'node:test';
import assert from 'node:assert/strict';
import { formatDate, getMessages } from './i18n.mjs';

test('English and Hebrew provide matching interface messages', () => {
  const english = getMessages('en');
  const hebrew = getMessages('he');
  assert.deepEqual(Object.keys(hebrew).sort(), Object.keys(english).sort());
  for (let night = 1; night <= 8; night++) {
    assert.match(english.description(night), new RegExp(`^${night} of eight`));
    assert.match(hebrew.description(night), new RegExp(`^${night} מתוך שמונת`));
    assert.ok(english.stage(night));
    assert.ok(hebrew.stage(night));
  }
});

test('dates are formatted in the selected language', () => {
  const date = new Date(Date.UTC(2026, 11, 4));
  assert.match(formatDate('en', date, true), /December/);
  assert.match(formatDate('he', date, true), /דצמבר/);
});
