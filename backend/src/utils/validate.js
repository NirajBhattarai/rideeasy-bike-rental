const { HttpError } = require('./httpError');

// Collects every problem so the client can show all of them at once.
function check(rules) {
  const errors = rules.filter(([ok]) => !ok).map(([, message]) => message);
  if (errors.length) throw new HttpError(400, 'Validation failed', errors);
}

const isNonEmptyString = (v, max = 255) => typeof v === 'string' && v.trim().length > 0 && v.length <= max;
const isEmail = (v) => typeof v === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const isPositiveNumber = (v) => typeof v === 'number' && Number.isFinite(v) && v > 0;
const isPositiveInt = (v) => Number.isInteger(Number(v)) && Number(v) > 0;
const isIsoDate = (v) => typeof v === 'string' && !Number.isNaN(Date.parse(v));

module.exports = { check, isNonEmptyString, isEmail, isPositiveNumber, isPositiveInt, isIsoDate };
