import test from 'node:test';
import assert from 'node:assert/strict';
import { convertInr, DEMO_RATES } from '../src/conversion.js';

for (const [code, rate] of Object.entries(DEMO_RATES)) {
  test(`${code}: one token costs its INR unit price`, () => {
    assert.equal(convertInr(rate, code), 1);
    assert.equal(convertInr(rate * 2, code), 2);
    assert.equal(convertInr(0, code), 0);
  });
}
test('selection recomputes from original INR', () => {
  assert.equal(convertInr(150757.99, 'ETH'), 1);
  assert.equal(convertInr(150757.99, 'BTC'), 150757.99 / 2330685.5);
});

test('invalid amounts and unknown currencies have no estimate', () => {
  for (const amount of [-1, Infinity, NaN, 'nope', Number.MAX_SAFE_INTEGER + 1]) {
    assert.equal(convertInr(amount, 'ETH'), null);
  }
  assert.equal(convertInr(10, 'UNKNOWN'), null);
  assert.equal(convertInr(10, 'toString'), null);
  assert.equal(convertInr('', 'ETH'), 0);
  assert.equal(convertInr('0.5', 'ETH'), 0.5 / DEMO_RATES.ETH);
});
