const express = require('express');
const { HttpError } = require('../utils/httpError');
const { check, isNonEmptyString } = require('../utils/validate');
const { authenticate, requireRole } = require('../middleware/auth');

module.exports = (db) => {
  const router = express.Router();

  router.get('/', async (req, res) => {
    const { rows } = await db.query('SELECT id, name, description FROM categories ORDER BY name');
    res.json({ categories: rows });
  });

  // US-10: admin creates a category.
  router.post('/', authenticate, requireRole('admin'), async (req, res) => {
    const { name, description = null } = req.body || {};
    check([[isNonEmptyString(name, 50), 'name is required (max 50 characters)']]);
    const existing = await db.query('SELECT id FROM categories WHERE LOWER(name) = LOWER($1)', [name.trim()]);
    if (existing.rows.length) throw new HttpError(409, 'A category with this name already exists');
    const { rows } = await db.query(
      'INSERT INTO categories (name, description) VALUES ($1, $2) RETURNING id, name, description',
      [name.trim(), description],
    );
    res.status(201).json({ category: rows[0] });
  });

  return router;
};
