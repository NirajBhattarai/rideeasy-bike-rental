const { calculatePrice } = require('../../src/services/pricing');

const start = '2027-01-10T09:00:00.000Z';
const at = (hours) => new Date(Date.parse(start) + hours * 3600 * 1000).toISOString();

describe('calculatePrice', () => {
  test('charges the hourly rate for short rentals', () => {
    expect(calculatePrice(start, at(3), 5, 30)).toBe(15);
  });

  test('rounds a started hour up to a full hour', () => {
    expect(calculatePrice(start, at(1.25), 5, 30)).toBe(10);
  });

  test('caps a single day at the daily rate', () => {
    expect(calculatePrice(start, at(10), 5, 30)).toBe(30);
  });

  test('charges full days plus the remaining hours', () => {
    expect(calculatePrice(start, at(26), 5, 30)).toBe(40);
  });

  test('handles decimal rates without floating point noise', () => {
    expect(calculatePrice(start, at(3), 4.1, 30)).toBe(12.3);
  });
});
