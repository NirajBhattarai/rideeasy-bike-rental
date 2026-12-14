const { overlaps, validateWindow } = require('../../src/services/availability');

describe('overlaps', () => {
  const a = ['2027-01-10T09:00:00Z', '2027-01-10T12:00:00Z'];

  test('detects a partial overlap', () => {
    expect(overlaps(...a, '2027-01-10T11:00:00Z', '2027-01-10T14:00:00Z')).toBe(true);
  });

  test('detects a range fully inside another', () => {
    expect(overlaps(...a, '2027-01-10T10:00:00Z', '2027-01-10T11:00:00Z')).toBe(true);
  });

  test('treats back-to-back ranges as not overlapping', () => {
    expect(overlaps(...a, '2027-01-10T12:00:00Z', '2027-01-10T15:00:00Z')).toBe(false);
  });

  test('returns false for ranges on different days', () => {
    expect(overlaps(...a, '2027-01-11T09:00:00Z', '2027-01-11T12:00:00Z')).toBe(false);
  });
});

describe('validateWindow', () => {
  const now = new Date('2027-01-01T00:00:00Z');

  test('accepts a valid future window', () => {
    const { start, end } = validateWindow('2027-01-02T09:00:00Z', '2027-01-02T12:00:00Z', now);
    expect(end - start).toBe(3 * 3600 * 1000);
  });

  test.each([
    [undefined, '2027-01-02T12:00:00Z', 'start must be an ISO 8601 date-time'],
    ['2027-01-02T12:00:00Z', '2027-01-02T09:00:00Z', 'end must be after start'],
    ['2026-12-31T09:00:00Z', '2026-12-31T12:00:00Z', 'start must not be in the past'],
    ['2027-01-02T09:00:00Z', '2027-01-10T09:00:00Z', 'a rental can last at most 7 days'],
  ])('rejects start=%s end=%s', (start, end, message) => {
    expect(() => validateWindow(start, end, now)).toThrow(
      expect.objectContaining({ status: 400, details: expect.arrayContaining([message]) }),
    );
  });
});
