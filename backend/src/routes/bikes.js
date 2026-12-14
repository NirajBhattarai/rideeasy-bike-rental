const express = require('express');
const { HttpError } = require('../utils/httpError');
const { check, isNonEmptyString, isPositiveNumber, isPositiveInt } = require('../utils/validate');
const { authenticate, requireRole } = require('../middleware/auth');
const { validateWindow, CONFLICTING_BIKES_SQL, STATUS_REASON } = require('../services/availability');
const { calculatePrice } = require('../services/pricing');

const BIKE_COLUMNS = `b.id, b.name, b.description, b.hourly_rate, b.daily_rate, b.status,
  b.category_id, c.name AS category_name`;
const BIKE_FROM = 'FROM bikes b JOIN categories c ON c.id = b.category_id';
const STATUSES = ['available', 'maintenance', 'retired'];

// pg returns NUMERIC as a string to avoid precision loss; rates are small enough for Number.
const toBike = (row) => ({
  id: row.id,
  name: row.name,
  description: row.description,
  hourlyRate: Number(row.hourly_rate),
  dailyRate: Number(row.daily_rate),
  status: row.status,
  category: { id: row.category_id, name: row.category_name },
});

function parseId(value) {
  check([[isPositiveInt(value), 'id must be a positive integer']]);
  return Number(value);
}

async function findBike(db, id) {
  const { rows } = await db.query(`SELECT ${BIKE_COLUMNS} ${BIKE_FROM} WHERE b.id = $1`, [id]);
  if (!rows.length) throw new HttpError(404, 'Bike not found');
  return rows[0];
}

module.exports = (db) => {
  const router = express.Router();

  // US-12 / US-14: browse bikes, optionally by category. Retired bikes are hidden.
  router.get('/', async (req, res) => {
    const params = [];
    let where = "b.status <> 'retired'";
    if (req.query.category !== undefined) {
      params.push(parseId(req.query.category));
      where += ` AND b.category_id = $${params.length}`;
    }
    const { rows } = await db.query(`SELECT ${BIKE_COLUMNS} ${BIKE_FROM} WHERE ${where} ORDER BY b.id`, params);
    res.json({ bikes: rows.map(toBike) });
  });

  // US-15: bikes that are free for the whole requested window (the issue-to-PR walkthrough example).
  router.get('/available', async (req, res) => {
    const { start, end } = validateWindow(req.query.start, req.query.end);
    const params = [start, end];
    let where = `b.status = 'available' AND b.id NOT IN (${CONFLICTING_BIKES_SQL})`;
    if (req.query.category !== undefined) {
      params.push(parseId(req.query.category));
      where += ` AND b.category_id = $${params.length}`;
    }
    const { rows } = await db.query(`SELECT ${BIKE_COLUMNS} ${BIKE_FROM} WHERE ${where} ORDER BY b.id`, params);
    res.json({
      start,
      end,
      bikes: rows.map((row) => ({
        ...toBike(row),
        estimatedPrice: calculatePrice(start, end, Number(row.hourly_rate), Number(row.daily_rate)),
      })),
    });
  });

  // US-13: bike details.
  router.get('/:id', async (req, res) => {
    res.json({ bike: toBike(await findBike(db, parseId(req.params.id))) });
  });

  // US-16: is this specific bike free for a window, and what would it cost?
  router.get('/:id/availability', async (req, res) => {
    const bike = await findBike(db, parseId(req.params.id));
    const { start, end } = validateWindow(req.query.start, req.query.end);
    const conflicts = await db.query(`${CONFLICTING_BIKES_SQL} AND bike_id = $3`, [start, end, bike.id]);
    const available = bike.status === 'available' && conflicts.rows.length === 0;
    res.json({
      bikeId: bike.id,
      start,
      end,
      available,
      reason: available ? null : STATUS_REASON[bike.status] || 'Bike is already reserved for part of this time',
      estimatedPrice: calculatePrice(start, end, Number(bike.hourly_rate), Number(bike.daily_rate)),
    });
  });

  // US-07: admin adds a bike.
  router.post('/', authenticate, requireRole('admin'), async (req, res) => {
    const { name, description = null, categoryId, hourlyRate, dailyRate } = req.body || {};
    check([
      [isNonEmptyString(name, 100), 'name is required (max 100 characters)'],
      [isPositiveInt(categoryId), 'categoryId must be a positive integer'],
      [isPositiveNumber(hourlyRate), 'hourlyRate must be a positive number'],
      [isPositiveNumber(dailyRate), 'dailyRate must be a positive number'],
    ]);
    const category = await db.query('SELECT id FROM categories WHERE id = $1', [categoryId]);
    if (!category.rows.length) throw new HttpError(400, 'Validation failed', ['categoryId does not exist']);
    const { rows } = await db.query(
      `INSERT INTO bikes (name, description, category_id, hourly_rate, daily_rate)
       VALUES ($1, $2, $3, $4, $5) RETURNING id`,
      [name.trim(), description, categoryId, hourlyRate, dailyRate],
    );
    res.status(201).json({ bike: toBike(await findBike(db, rows[0].id)) });
  });

  // US-08 / US-11: admin edits details, pricing or status (e.g. 'maintenance'). Only sent fields change.
  router.patch('/:id', authenticate, requireRole('admin'), async (req, res) => {
    const id = parseId(req.params.id);
    await findBike(db, id);
    const body = req.body || {};
    const fields = {
      name: ['name', (v) => isNonEmptyString(v, 100), 'name must be a non-empty string'],
      description: ['description', (v) => v === null || typeof v === 'string', 'description must be a string'],
      categoryId: ['category_id', isPositiveInt, 'categoryId must be a positive integer'],
      hourlyRate: ['hourly_rate', isPositiveNumber, 'hourlyRate must be a positive number'],
      dailyRate: ['daily_rate', isPositiveNumber, 'dailyRate must be a positive number'],
      status: ['status', (v) => STATUSES.includes(v), `status must be one of: ${STATUSES.join(', ')}`],
    };
    const sent = Object.keys(fields).filter((key) => body[key] !== undefined);
    check([
      [sent.length > 0, `send at least one of: ${Object.keys(fields).join(', ')}`],
      ...sent.map((key) => [fields[key][1](body[key]), fields[key][2]]),
    ]);
    const assignments = sent.map((key, i) => `${fields[key][0]} = $${i + 1}`).join(', ');
    await db.query(`UPDATE bikes SET ${assignments} WHERE id = $${sent.length + 1}`, [...sent.map((k) => body[k]), id]);
    res.json({ bike: toBike(await findBike(db, id)) });
  });

  // US-09: admin retires a bike. Soft delete keeps reservation history intact.
  router.delete('/:id', authenticate, requireRole('admin'), async (req, res) => {
    const id = parseId(req.params.id);
    await findBike(db, id);
    await db.query("UPDATE bikes SET status = 'retired' WHERE id = $1", [id]);
    res.json({ bike: toBike(await findBike(db, id)) });
  });

  return router;
};
