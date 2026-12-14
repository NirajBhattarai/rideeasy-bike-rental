require('dotenv').config();
const { Pool } = require('pg');
const { createApp } = require('./app');

if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET is not set. Copy .env.example to .env first.');
  process.exit(1);
}

const db = new Pool({ connectionString: process.env.DATABASE_URL });
const port = process.env.PORT || 4000;

createApp({ db }).listen(port, () => {
  console.log(`RideEasy API listening on http://localhost:${port} (docs at /api/docs)`);
});
