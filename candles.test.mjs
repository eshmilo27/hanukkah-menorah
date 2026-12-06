import test from 'node:test';
import assert from 'node:assert/strict';
import { candleStates } from './candles.mjs';

test('each night lights the rightmost holiday candles and a separate shamash', () => {
  for (let night = 1; night <= 8; night++) {
    const candles = candleStates(night);
    const holiday = candles.filter(candle => !candle.shamash);
    assert.equal(candles.length, 9);
    assert.equal(candles.filter(candle => candle.shamash && candle.lit).length, 1);
    assert.deepEqual(holiday.map(candle => candle.lit), holiday.map((_, index) => index >= 8 - night));
  }
  assert.throws(() => candleStates(0), RangeError);
  assert.throws(() => candleStates(9), RangeError);
});
