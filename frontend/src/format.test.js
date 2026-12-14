import { describe, expect, test } from 'vitest';
import { formatMoney, localInputToIso } from './format.js';

describe('formatMoney', () => {
  test('always shows two decimals', () => {
    expect(formatMoney(15)).toBe('$15.00');
    expect(formatMoney('12.3')).toBe('$12.30');
  });
});

describe('localInputToIso', () => {
  test('converts a datetime-local value to an ISO string', () => {
    const iso = localInputToIso('2027-01-10T09:00');
    expect(new Date(iso).getTime()).toBe(new Date('2027-01-10T09:00').getTime());
    expect(iso.endsWith('Z')).toBe(true);
  });

  test('returns an empty string for empty or invalid input', () => {
    expect(localInputToIso('')).toBe('');
    expect(localInputToIso('not a date')).toBe('');
  });
});
