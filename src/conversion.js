// Fixed values from the original assignment, in INR per token. Not live quotes.
export const DEMO_RATES = Object.freeze({
  ETH: 150757.99, BTC: 2330685.5, MATIC: 79.58,
  BNB: 27381.63, XRP: 37.93, SOL: 1809.36,
});

export function convertInr(amount, code) {
  const value = Number(amount);
  const rate = DEMO_RATES[code];
  if (!Number.isFinite(value) || value < 0 || value > Number.MAX_SAFE_INTEGER ||
      typeof rate !== 'number') return null;
  return value / rate;
}
