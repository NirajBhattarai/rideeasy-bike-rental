-- RideEasy database schema (PostgreSQL 14+)
-- Covers the MVP tables. Tables for rentals, payments and feedback are
-- designed in docs/database-design.md and are added in Sprint 3 (EPIC-06/07/08).

DROP TABLE IF EXISTS reservations;
DROP TABLE IF EXISTS bikes;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(100) NOT NULL,
  email         VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role          VARCHAR(20)  NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE TABLE categories (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(50) NOT NULL UNIQUE,
  description TEXT
);

CREATE TABLE bikes (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(100)  NOT NULL,
  category_id INTEGER       NOT NULL REFERENCES categories(id),
  description TEXT,
  hourly_rate NUMERIC(8, 2) NOT NULL CHECK (hourly_rate > 0),
  daily_rate  NUMERIC(8, 2) NOT NULL CHECK (daily_rate > 0),
  status      VARCHAR(20)   NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'maintenance', 'retired')),
  created_at  TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE TABLE reservations (
  id          SERIAL PRIMARY KEY,
  user_id     INTEGER       NOT NULL REFERENCES users(id),
  bike_id     INTEGER       NOT NULL REFERENCES bikes(id),
  start_time  TIMESTAMPTZ   NOT NULL,
  end_time    TIMESTAMPTZ   NOT NULL,
  total_price NUMERIC(10, 2) NOT NULL,
  status      VARCHAR(20)   NOT NULL DEFAULT 'reserved' CHECK (status IN ('reserved', 'cancelled', 'active', 'completed')),
  created_at  TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  CHECK (end_time > start_time)
);

CREATE INDEX idx_reservations_bike_time ON reservations (bike_id, start_time, end_time);
CREATE INDEX idx_reservations_user ON reservations (user_id);
