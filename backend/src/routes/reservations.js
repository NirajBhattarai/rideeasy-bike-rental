const express = require('express');
const { HttpError } = require('../utils/httpError');
const { check, isPositiveInt } = require('../utils/validate');
const { authenticate, requireRole } = require('../middleware/auth');
const { validateWindow, CONFLICTING_BIKES_SQL, STATUS_REASON } = require('../services/availability');
const { calculatePrice } = require('../services/pricing');

const toReservation = (row) => ({
  id: row.id,
  userId: row.user_id,
  bikeId: row.bike_id,
  bikeName: row.bike_name,
  startTime: row.start_time,
  endTime: row.end_time,
  totalPrice: Number(row.total_price),
  status: row.status,
  createdAt: row.created_at,
});

const SELECT_RESERVATION = `SELECT r.*, b.name AS bike_name FROM reservations r JOIN bikes b ON b.id = r.bike_id`;

module.exports = (db) => {
  const router = express.Router();
  router.use(authenticate);

  // US-17 + US-18: create a reservation without double booking.
  router.post('/', async (req, res) => {
    const { bikeId, startTime, endTime } = req.body || {};
    check([[isPositiveInt(bikeId), 'bikeId must be a positive integer']]);
    const { start, end } = validateWindow(startTime, endTime);

    // Decision D-04: lock the bike row so two simultaneous requests for the same bike
    // run one after the other; the second one then sees the first one's reservation.
    const client = await db.connect();
    try {
      await client.query('BEGIN');
      const bikeResult = await client.query('SELECT * FROM bikes WHERE id = $1 FOR UPDATE', [bikeId]);
      const bike = bikeResult.rows[0];
      if (!bike) throw new HttpError(404, 'Bike not found');
      if (bike.status !== 'available') throw new HttpError(409, `${STATUS_REASON[bike.status]} and cannot be reserved`);

      const conflicts = await client.query(`${CONFLICTING_BIKES_SQL} AND bike_id = $3`, [start, end, bikeId]);
      if (conflicts.rows.length) throw new HttpError(409, 'Bike is already reserved for part of this time');

      const totalPrice = calculatePrice(start, end, Number(bike.hourly_rate), Number(bike.daily_rate));
      const inserted = await client.query(
        `INSERT INTO reservations (user_id, bike_id, start_time, end_time, total_price)
         VALUES ($1, $2, $3, $4, $5) RETURNING id`,
        [req.user.id, bikeId, start, end, totalPrice],
      );
      await client.query('COMMIT');
      const { rows } = await db.query(`${SELECT_RESERVATION} WHERE r.id = $1`, [inserted.rows[0].id]);
      res.status(201).json({ reservation: toReservation(rows[0]) });
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  });

  // US-26 (partial): the signed-in customer's own reservations, newest first.
  router.get('/me', async (req, res) => {
    const { rows } = await db.query(`${SELECT_RESERVATION} WHERE r.user_id = $1 ORDER BY r.start_time DESC`, [req.user.id]);
    res.json({ reservations: rows.map(toReservation) });
  });

  // US-20: admin sees every reservation.
  router.get('/', requireRole('admin'), async (req, res) => {
    const { rows } = await db.query(`${SELECT_RESERVATION} ORDER BY r.start_time DESC`);
    res.json({ reservations: rows.map(toReservation) });
  });

  // US-19: cancel. Owners can cancel their own; admins can cancel any. Only 'reserved' can be cancelled.
  router.patch('/:id/cancel', async (req, res) => {
    check([[isPositiveInt(req.params.id), 'id must be a positive integer']]);
    const { rows } = await db.query(`${SELECT_RESERVATION} WHERE r.id = $1`, [Number(req.params.id)]);
    const reservation = rows[0];
    // 404 (not 403) for other people's reservations so ids cannot be probed.
    if (!reservation || (reservation.user_id !== req.user.id && req.user.role !== 'admin')) {
      throw new HttpError(404, 'Reservation not found');
    }
    if (reservation.status !== 'reserved') {
      throw new HttpError(409, `Only reserved bookings can be cancelled (this one is ${reservation.status})`);
    }
    await db.query("UPDATE reservations SET status = 'cancelled' WHERE id = $1", [reservation.id]);
    res.json({ reservation: toReservation({ ...reservation, status: 'cancelled' }) });
  });

  return router;
};
