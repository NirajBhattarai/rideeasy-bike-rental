const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const { newDb } = require('pg-mem');
const { createApp } = require('../src/app');

process.env.JWT_SECRET = 'test-secret-only-used-in-tests';

const schema = fs.readFileSync(path.join(__dirname, '../../database/schema.sql'), 'utf8');

// Builds a fresh in-memory PostgreSQL with the real schema and a few known rows.
async function setupTestApp() {
  const mem = newDb();
  mem.public.none(schema);
  const { Pool } = mem.adapters.createPg();
  const db = new Pool();

  const hash = await bcrypt.hash('Admin@12345', 4);
  await db.query(`INSERT INTO users (name, email, password_hash, role) VALUES ('Admin', 'admin@rideeasy.test', $1, 'admin')`, [hash]);
  await db.query(`INSERT INTO categories (name) VALUES ('City'), ('Mountain')`);
  await db.query(`INSERT INTO bikes (name, category_id, hourly_rate, daily_rate, status) VALUES
    ('City Cruiser', 1, 5, 30, 'available'),
    ('Trail Blazer', 2, 8, 50, 'available'),
    ('Broken Bike', 1, 5, 30, 'maintenance')`);

  return { app: createApp({ db }), db };
}

// ISO string for a time N hours from now (rounded to the hour so prices are predictable).
function hoursFromNow(hours) {
  const d = new Date();
  d.setUTCMinutes(0, 0, 0);
  d.setUTCHours(d.getUTCHours() + hours);
  return d.toISOString();
}

module.exports = { setupTestApp, hoursFromNow };
