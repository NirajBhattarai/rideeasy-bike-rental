const { check, isIsoDate } = require('../utils/validate');

const MAX_RENTAL_DAYS = 7;
// Reservations in these states block the bike; cancelled/completed ones do not (decision D-03).
const BLOCKING_STATUSES = ['reserved', 'active'];

// Two time ranges overlap when each one starts before the other ends.
// Touching ranges (one ends exactly when the next starts) do NOT overlap.
function overlaps(aStart, aEnd, bStart, bEnd) {
  return new Date(aStart) < new Date(bEnd) && new Date(bStart) < new Date(aEnd);
}

function validateWindow(start, end, now = new Date()) {
  check([
    [isIsoDate(start), 'start must be an ISO 8601 date-time'],
    [isIsoDate(end), 'end must be an ISO 8601 date-time'],
  ]);
  const s = new Date(start);
  const e = new Date(end);
  check([
    [e > s, 'end must be after start'],
    [s >= now, 'start must not be in the past'],
    [e - s <= MAX_RENTAL_DAYS * 24 * 60 * 60 * 1000, `a rental can last at most ${MAX_RENTAL_DAYS} days`],
  ]);
  return { start: s, end: e };
}

// Ids of bikes that have a blocking reservation overlapping the window. $1=start, $2=end.
// Same rule as overlaps(): existing.start < requested.end AND existing.end > requested.start.
const CONFLICTING_BIKES_SQL = `SELECT bike_id FROM reservations
  WHERE status IN ('${BLOCKING_STATUSES.join("','")}')
    AND start_time < $2 AND end_time > $1`;

// Human-readable reason for a bike that cannot be booked because of its status.
const STATUS_REASON = { maintenance: 'Bike is under maintenance', retired: 'Bike is retired' };

module.exports = { STATUS_REASON, overlaps, validateWindow, CONFLICTING_BIKES_SQL, BLOCKING_STATUSES, MAX_RENTAL_DAYS };
