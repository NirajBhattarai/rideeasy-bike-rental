const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { HttpError } = require('../utils/httpError');
const { check, isNonEmptyString, isEmail } = require('../utils/validate');
const { authenticate } = require('../middleware/auth');

const publicUser = ({ id, name, email, role }) => ({ id, name, email, role });

function signToken(user) {
  return jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '2h',
  });
}

module.exports = (db) => {
  const router = express.Router();

  // US-03: customer registration. Everyone who registers is a customer; admins are seeded.
  router.post('/register', async (req, res) => {
    const { name, email, password } = req.body || {};
    check([
      [isNonEmptyString(name, 100), 'name is required (max 100 characters)'],
      [isEmail(email), 'email must be a valid email address'],
      [typeof password === 'string' && password.length >= 8, 'password must be at least 8 characters'],
    ]);
    const normalizedEmail = email.toLowerCase();
    const existing = await db.query('SELECT id FROM users WHERE email = $1', [normalizedEmail]);
    if (existing.rows.length) throw new HttpError(409, 'An account with this email already exists');

    const passwordHash = await bcrypt.hash(password, 10);
    const { rows } = await db.query(
      `INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3)
       RETURNING id, name, email, role`,
      [name.trim(), normalizedEmail, passwordHash],
    );
    res.status(201).json({ user: publicUser(rows[0]), token: signToken(rows[0]) });
  });

  // US-04: login. The same message for "no such user" and "wrong password" avoids leaking which emails exist.
  router.post('/login', async (req, res) => {
    const { email, password } = req.body || {};
    check([
      [isEmail(email), 'email must be a valid email address'],
      [isNonEmptyString(password), 'password is required'],
    ]);
    const { rows } = await db.query('SELECT * FROM users WHERE email = $1', [email.toLowerCase()]);
    const user = rows[0];
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      throw new HttpError(401, 'Invalid email or password');
    }
    res.json({ user: publicUser(user), token: signToken(user) });
  });

  router.get('/me', authenticate, async (req, res) => {
    const { rows } = await db.query('SELECT id, name, email, role FROM users WHERE id = $1', [req.user.id]);
    if (!rows.length) throw new HttpError(404, 'User not found');
    res.json({ user: rows[0] });
  });

  return router;
};
