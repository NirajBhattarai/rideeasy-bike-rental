# Database Design

- **DBMS:** PostgreSQL 14+ (CI and Docker Compose use PostgreSQL 16).
- **Schema file:** [`database/schema.sql`](../database/schema.sql) · **Seed data:** [`database/seed.sql`](../database/seed.sql).
- Tables marked *(Sprint 3)* are designed here but **not yet in `schema.sql`**. Adding them is part of the Sprint 3 student exercises.

## Entity-relationship diagram

```mermaid
erDiagram
    USERS ||--o{ RESERVATIONS : makes
    CATEGORIES ||--o{ BIKES : groups
    BIKES ||--o{ RESERVATIONS : "is booked in"
    RESERVATIONS ||--o{ PAYMENTS : "is paid by"
    RESERVATIONS ||--o| FEEDBACK : "receives"

    USERS {
        int id PK
        varchar name
        varchar email UK
        varchar password_hash
        varchar role "customer | admin"
        timestamptz created_at
    }
    CATEGORIES {
        int id PK
        varchar name UK
        text description
    }
    BIKES {
        int id PK
        varchar name
        int category_id FK
        text description
        numeric hourly_rate "> 0"
        numeric daily_rate "> 0"
        varchar status "available | maintenance | retired"
        timestamptz created_at
    }
    RESERVATIONS {
        int id PK
        int user_id FK
        int bike_id FK
        timestamptz start_time
        timestamptz end_time "> start_time"
        numeric total_price
        varchar status "reserved | cancelled | active | completed"
        timestamptz created_at
    }
    PAYMENTS {
        int id PK
        int reservation_id FK
        numeric amount
        varchar card_last4
        varchar status "succeeded | failed"
        timestamptz created_at
    }
    FEEDBACK {
        int id PK
        int reservation_id FK, UK
        int rating "1-5"
        text comment
        timestamptz created_at
    }
```

## Tables

### `users`
| Column | Type | Rules |
|--------|------|-------|
| `id` | `SERIAL` | Primary key |
| `name` | `VARCHAR(100)` | Required |
| `email` | `VARCHAR(255)` | Required, **unique**, stored lower-case by the API |
| `password_hash` | `VARCHAR(255)` | bcrypt hash, never returned by the API |
| `role` | `VARCHAR(20)` | `customer` (default) or `admin` (CHECK) |
| `created_at` | `TIMESTAMPTZ` | Default `NOW()` |

*(Sprint 3, US-28)* add `blocked BOOLEAN NOT NULL DEFAULT FALSE`.

### `categories`
| Column | Type | Rules |
|--------|------|-------|
| `id` | `SERIAL` | Primary key |
| `name` | `VARCHAR(50)` | Required, unique |
| `description` | `TEXT` | Optional |

### `bikes`
| Column | Type | Rules |
|--------|------|-------|
| `id` | `SERIAL` | Primary key |
| `name` | `VARCHAR(100)` | Required |
| `category_id` | `INTEGER` | FK → `categories.id` |
| `description` | `TEXT` | Optional |
| `hourly_rate`, `daily_rate` | `NUMERIC(8,2)` | Required, `> 0` (CHECK). `NUMERIC`, not `FLOAT`, because money needs exact decimals |
| `status` | `VARCHAR(20)` | `available` / `maintenance` / `retired` (CHECK) |
| `created_at` | `TIMESTAMPTZ` | Default `NOW()` |

### `reservations`
| Column | Type | Rules |
|--------|------|-------|
| `id` | `SERIAL` | Primary key |
| `user_id` | `INTEGER` | FK → `users.id` |
| `bike_id` | `INTEGER` | FK → `bikes.id` |
| `start_time`, `end_time` | `TIMESTAMPTZ` | Required; CHECK `end_time > start_time` |
| `total_price` | `NUMERIC(10,2)` | Price at booking time (does not change if rates change) |
| `status` | `VARCHAR(20)` | `reserved` / `cancelled` / `active` / `completed` (CHECK) |
| `created_at` | `TIMESTAMPTZ` | Default `NOW()` |

**Indexes:** `(bike_id, start_time, end_time)` for the availability check; `(user_id)` for "my reservations".

*(Sprint 3, US-21/US-22)* add `picked_up_at TIMESTAMPTZ`, `returned_at TIMESTAMPTZ`, `late_fee NUMERIC(10,2) NOT NULL DEFAULT 0`.

### `payments` *(Sprint 3, US-24)*
```sql
CREATE TABLE payments (
  id             SERIAL PRIMARY KEY,
  reservation_id INTEGER       NOT NULL REFERENCES reservations(id),
  amount         NUMERIC(10, 2) NOT NULL CHECK (amount > 0),
  card_last4     CHAR(4)       NOT NULL,
  status         VARCHAR(20)   NOT NULL CHECK (status IN ('succeeded', 'failed')),
  created_at     TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);
```
One reservation can have several `failed` payments but at most one `succeeded` payment (checked in the API).

### `feedback` *(Sprint 3, US-27)*
```sql
CREATE TABLE feedback (
  id             SERIAL PRIMARY KEY,
  reservation_id INTEGER     NOT NULL UNIQUE REFERENCES reservations(id),
  rating         INTEGER     NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment        VARCHAR(500),
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

## Reservation status lifecycle

A reservation **is** the rental: it moves through these states rather than being copied into a separate rentals table. This keeps one row per booking and makes history queries simple.

```mermaid
stateDiagram-v2
    [*] --> reserved: customer reserves (US-17)
    reserved --> cancelled: customer/admin cancels (US-19)
    reserved --> active: admin starts rental (US-21)
    active --> completed: admin completes rental (US-22)
    cancelled --> [*]
    completed --> [*]
```

Only `reserved` and `active` **block** the bike. `cancelled` and `completed` do not.

## The overlap query

Two time ranges overlap when **each starts before the other ends**:

```sql
-- Bikes that are busy for the window [$1, $2)
SELECT bike_id FROM reservations
WHERE status IN ('reserved', 'active')
  AND start_time < $2   -- existing starts before requested end
  AND end_time   > $1;  -- existing ends after requested start
```

Because the comparisons are strict (`<`, `>`), a reservation ending at 12:00 does **not** block one starting at 12:00. That is the back-to-back case in the tests.

## Design choices explained

| Choice | Reason | Alternative considered |
|--------|--------|------------------------|
| Integer `SERIAL` ids | Simple, readable in examples | UUIDs: better for distributed systems, harder to read |
| `VARCHAR` + `CHECK` for statuses | Easy to read and change | PostgreSQL `ENUM` types: stricter but awkward to alter |
| Soft delete bikes (`retired`) | Past reservations must still point to a real bike | `DELETE` would break foreign keys or lose history |
| Store `total_price` on reservation | Price agreed at booking must not change | Recalculate every time: wrong after a price change |
| Overlap check in a transaction with `FOR UPDATE` | Easy to explain, works everywhere | `EXCLUDE USING gist` constraint with `tstzrange`: strongest, but needs the `btree_gist` extension and advanced SQL. Noted as future hardening (D-04) |

## Seed data

| Table | Rows | Notes |
|-------|------|-------|
| users | 2 | `admin@rideeasy.local` / `Admin@12345`, `customer@rideeasy.local` / `Customer@123`. **Demo passwords. Never use in production.** |
| categories | 4 | City, Mountain, Electric, Kids |
| bikes | 8 | One (`Ridge Runner`) in `maintenance` |
| reservations | 1 | Demo customer, City Cruiser 01, starting 24 h after the seed runs |
