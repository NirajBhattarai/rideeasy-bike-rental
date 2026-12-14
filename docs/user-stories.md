# User Stories

This is the **single source of truth** for RideEasy user stories. Every other document (backlog, sprint plans, Gantt chart, issues) refers to the IDs defined here.

- **31 user stories** (US-01 … US-31) across **10 epics** (EPIC-01 … EPIC-10).
- Story points use the Fibonacci scale explained in [`project-management/estimation-guide.md`](../project-management/estimation-guide.md).
- Priority values: **Critical** (the product cannot launch without it), **High**, **Medium**, **Low**.
- Tasks for each story are listed in [`project-management/product-backlog.md`](../project-management/product-backlog.md).
- **Status** shows what the reference code in this repository already does. The code represents the project **at the end of Sprint 2**. Stories marked *Open* are left for students to build in Sprints 3 and 4.

> **IDs are not GitHub issue numbers.** `US-15` is our planning ID. When you create the story on GitHub it will get a number such as `#37`, assigned by GitHub in creation order. Put the planning ID in the issue title (`[STORY] US-15 List bikes available for a time window`) so both are visible.

## Shared Definition of Done (applies to every story)

A story is **Done** only when all of these are true:

1. All acceptance criteria are met and demonstrated.
2. Automated tests cover the acceptance criteria; `npm test` passes locally and in CI.
3. `npm run lint` passes.
4. The code was merged into `main` through a pull request approved by at least one teammate.
5. API changes are reflected in `backend/src/openapi.json` (Swagger) and `docs/api-documentation.md`.
6. The issue is closed (automatically via `Closes #N`) and the project board card is in **Done**.

Stories below list only *additional* Done items.

## Summary table

| ID | Title | Epic | Priority | Points | Sprint | Status |
|----|-------|------|----------|--------|--------|--------|
| US-01 | Repository skeleton and CI | EPIC-01 | Critical | 3 | 1 | Implemented |
| US-02 | Database schema and seed data | EPIC-01 | Critical | 5 | 1 | Implemented |
| US-03 | Customer registration | EPIC-02 | Critical | 3 | 1 | Implemented |
| US-04 | Login | EPIC-02 | Critical | 3 | 1 | Implemented |
| US-05 | Role-based access for admins | EPIC-02 | High | 3 | 1 | Implemented |
| US-06 | Logout | EPIC-02 | Medium | 1 | 1 | Implemented |
| US-07 | Admin adds a bike | EPIC-03 | High | 3 | 1 | Implemented |
| US-08 | Admin edits bike details and pricing | EPIC-03 | High | 2 | 1 | Implemented |
| US-09 | Admin retires a bike | EPIC-03 | Medium | 2 | 1 | Implemented |
| US-10 | Admin manages categories | EPIC-03 | Medium | 3 | 1 | Implemented (create + list) |
| US-11 | Admin puts a bike into maintenance | EPIC-03 | High | 2 | 1 | Implemented |
| US-12 | Browse bikes | EPIC-04 | Critical | 3 | 2 | Implemented |
| US-13 | View bike details | EPIC-04 | High | 2 | 2 | Implemented (API) |
| US-14 | Filter bikes by category | EPIC-04 | Medium | 2 | 2 | Implemented |
| US-15 | List bikes available for a time window | EPIC-04 | Critical | 5 | 2 | Implemented |
| US-16 | Check one bike's availability | EPIC-04 | High | 3 | 2 | Implemented (API) |
| US-17 | Reserve a bike | EPIC-05 | Critical | 5 | 2 | Implemented |
| US-18 | Prevent double booking | EPIC-05 | Critical | 5 | 2 | Implemented |
| US-19 | Cancel a reservation | EPIC-05 | High | 3 | 2 | Implemented |
| US-20 | Admin views all reservations | EPIC-05 | Medium | 3 | 2 | Implemented (API) |
| US-21 | Start a rental at pick-up | EPIC-06 | High | 3 | 3 | Open |
| US-22 | Complete a rental at return (with late fee) | EPIC-06 | High | 5 | 3 | Open |
| US-23 | Admin tracks active rentals | EPIC-06 | Medium | 2 | 3 | Open |
| US-24 | Simulated payment | EPIC-07 | High | 5 | 3 | Open |
| US-25 | Payment receipt | EPIC-07 | Low | 2 | 3 | Open |
| US-26 | Rental history | EPIC-08 | Medium | 3 | 3 | Partial (list own reservations) |
| US-27 | Submit feedback | EPIC-08 | Low | 2 | 3 | Open |
| US-28 | Admin manages customers | EPIC-09 | Medium | 3 | 3 | Open |
| US-29 | Admin basic reports | EPIC-09 | Medium | 5 | 3 | Open |
| US-30 | End-to-end integration test suite | EPIC-10 | High | 5 | 4 | Partial (API integration tests) |
| US-31 | Release v1.0 | EPIC-10 | High | 3 | 4 | Open |

**Total: 99 story points** (Sprint 1: 30, Sprint 2: 31, Sprint 3: 30, Sprint 4: 8).

---

## EPIC-01: Project Setup and Architecture

### US-01 — Repository skeleton and CI
- **Epic:** EPIC-01 · **Priority:** Critical · **Points:** 3 · **Dependencies:** none (Sprint 0 architecture decisions)

> As a **developer**,
> I want **a repository with `backend/`, `frontend/` and `database/` folders, lint and test scripts, and a CI pipeline**,
> So that **every team member can start work in parallel and broken code is caught before it is merged**.

**Acceptance criteria**
1. Given a fresh clone, when I run `npm install && npm test` in `backend/` and `frontend/`, then both succeed.
2. Given a pull request is opened, when CI runs, then lint, tests and the frontend build run, and a failure shows a red check on the PR.
3. Given the repository, when I look for configuration, then `backend/.env.example` documents every variable and no real secret is committed.

**Additional DoD:** CI workflow merged; branch protection on `main` requires the CI checks.

### US-02 — Database schema and seed data
- **Epic:** EPIC-01 · **Priority:** Critical · **Points:** 5 · **Dependencies:** US-01

> As a **developer**,
> I want **a PostgreSQL schema with realistic seed data**,
> So that **I can build and test features against the same data as everyone else**.

**Acceptance criteria**
1. Given an empty PostgreSQL 16 database, when I run `database/schema.sql` then `database/seed.sql`, then both complete without errors.
2. Given the seed data, then there is one admin, one customer, at least 4 categories and at least 8 bikes, including one bike in `maintenance`.
3. Given a reservation row, when `end_time <= start_time`, then the database rejects it (CHECK constraint).
4. Given a bike, when its `status` is not one of `available`, `maintenance`, `retired`, then the database rejects it.

**Additional DoD:** ER diagram in `docs/database-design.md` matches the schema.

---

## EPIC-02: User Authentication and Authorization

### US-03 — Customer registration
- **Epic:** EPIC-02 · **Priority:** Critical · **Points:** 3 · **Dependencies:** US-02

> As a **visitor**,
> I want **to create an account with my name, email and password**,
> So that **I can reserve bikes and see my bookings**.

**Acceptance criteria**
1. Given valid name, email and a password of at least 8 characters, when I register, then I get `201` with my user (role `customer`) and a token, and I am logged in.
2. Given an email that already exists (case-insensitive), when I register, then I get `409` "An account with this email already exists".
3. Given missing or invalid fields, when I register, then I get `400` listing **every** problem at once.
4. The password is stored only as a bcrypt hash and never returned by the API.

### US-04 — Login
- **Epic:** EPIC-02 · **Priority:** Critical · **Points:** 3 · **Dependencies:** US-03

> As a **registered customer or admin**,
> I want **to log in with my email and password**,
> So that **I can use features that need my identity**.

**Acceptance criteria**
1. Given correct credentials, when I log in, then I get `200` with my user and a JWT valid for 2 hours.
2. Given a wrong password **or** an unknown email, when I log in, then I get `401` with the same message "Invalid email or password" (no hint which part was wrong).
3. Given a valid token, when I call `GET /api/auth/me`, then I get my profile.
4. Given a missing, malformed or expired token, when I call a protected endpoint, then I get `401`.

### US-05 — Role-based access for admins
- **Epic:** EPIC-02 · **Priority:** High · **Points:** 3 · **Dependencies:** US-04

> As the **shop owner**,
> I want **only admin accounts to be able to change bikes, categories and see all reservations**,
> So that **customers cannot change prices or see other people's bookings**.

**Acceptance criteria**
1. Given a customer token, when I call an admin endpoint (e.g. `POST /api/bikes`), then I get `403`.
2. Given an admin token, when I call the same endpoint with valid data, then it succeeds.
3. Given the frontend, when a customer is logged in, then admin navigation is not shown.
4. New registrations are always `customer`; there is no API to self-promote to admin.

### US-06 — Logout
- **Epic:** EPIC-02 · **Priority:** Medium · **Points:** 1 · **Dependencies:** US-04

> As a **logged-in user**,
> I want **to log out**,
> So that **the next person using this computer cannot use my account**.

**Acceptance criteria**
1. Given I am logged in, when I click "Log out", then the token is removed from the browser and I see the public bike list.
2. Given I logged out, when I reload the page, then I am still logged out.

---

## EPIC-03: Bike Management

### US-07 — Admin adds a bike
- **Epic:** EPIC-03 · **Priority:** High · **Points:** 3 · **Dependencies:** US-05, US-10

> As an **admin**,
> I want **to add a bike with name, category, description, hourly and daily rate**,
> So that **customers can rent new bikes as soon as they arrive**.

**Acceptance criteria**
1. Given valid data, when I add a bike, then I get `201` and the bike has status `available`.
2. Given a `categoryId` that does not exist, then I get `400` "categoryId does not exist".
3. Given a rate that is zero, negative or not a number, then I get `400`.
4. Given I am not an admin, then I get `403`.

### US-08 — Admin edits bike details and pricing
- **Epic:** EPIC-03 · **Priority:** High · **Points:** 2 · **Dependencies:** US-07

> As an **admin**,
> I want **to change a bike's name, description, category or rates**,
> So that **the catalogue and prices stay correct**.

**Acceptance criteria**
1. Given a bike, when I `PATCH` only `hourlyRate`, then only the hourly rate changes.
2. Given an empty body, then I get `400` explaining which fields can be sent.
3. Given an unknown bike id, then I get `404`.
4. Price changes do not change the price of reservations that already exist.

### US-09 — Admin retires a bike
- **Epic:** EPIC-03 · **Priority:** Medium · **Points:** 2 · **Dependencies:** US-07

> As an **admin**,
> I want **to retire a bike that is sold or broken beyond repair**,
> So that **customers no longer see it, while old reservations still show which bike was used**.

**Acceptance criteria**
1. Given a bike, when I `DELETE /api/bikes/:id`, then its status becomes `retired` (soft delete; the row is kept).
2. Given a retired bike, then it does not appear in `GET /api/bikes` or in availability searches.
3. Given past reservations for that bike, then they still show the bike's name.

### US-10 — Admin manages categories
- **Epic:** EPIC-03 · **Priority:** Medium · **Points:** 3 · **Dependencies:** US-05

> As an **admin**,
> I want **to create bike categories such as City, Mountain or Electric**,
> So that **customers can filter bikes by the type they need**.

**Acceptance criteria**
1. Given a new name, when I create a category, then I get `201`.
2. Given a name that already exists (case-insensitive), then I get `409`.
3. Given anyone (logged in or not), when they call `GET /api/categories`, then categories are returned sorted by name.

*Renaming and deleting categories are out of scope for v1.0 (see `docs/project-scope.md`).*

### US-11 — Admin puts a bike into maintenance
- **Epic:** EPIC-03 · **Priority:** High · **Points:** 2 · **Dependencies:** US-08 · **Decision:** [D-08](project-discussions.md#d-08-should-admins-be-able-to-block-bikes-for-maintenance)

> As an **admin**,
> I want **to mark a bike as under maintenance and back to available**,
> So that **customers cannot reserve a bike that is being repaired**.

**Acceptance criteria**
1. Given a bike, when I `PATCH` `{ "status": "maintenance" }`, then it no longer appears in availability searches and cannot be reserved (`409`).
2. Given a bike in maintenance, when I set `status` back to `available`, then it can be reserved again.
3. Given an invalid status such as `stolen`, then I get `400`.

---

## EPIC-04: Bike Search and Availability

### US-12 — Browse bikes
- **Epic:** EPIC-04 · **Priority:** Critical · **Points:** 3 · **Dependencies:** US-07 · **Decision:** [D-01](project-discussions.md#d-01-should-customers-be-able-to-reserve-bikes-without-registering)

> As a **customer** (logged in or not),
> I want **to see the list of bikes with category, rates and status**,
> So that **I can choose a bike that suits me**.

**Acceptance criteria**
1. Given I am not logged in, when I open the site, then I see all non-retired bikes.
2. Each bike shows name, description, category, hourly rate, daily rate and status.
3. Given there are no bikes, then I see "No bikes match." instead of an empty table.

### US-13 — View bike details
- **Epic:** EPIC-04 · **Priority:** High · **Points:** 2 · **Dependencies:** US-12

> As a **customer**,
> I want **to see the details of one bike**,
> So that **I know exactly what I am renting and what it costs**.

**Acceptance criteria**
1. Given a bike id, when I call `GET /api/bikes/:id`, then I get its details including category name.
2. Given an unknown id, then `404`; given a non-numeric id, then `400`.

### US-14 — Filter bikes by category
- **Epic:** EPIC-04 · **Priority:** Medium · **Points:** 2 · **Dependencies:** US-10, US-12

> As a **customer**,
> I want **to filter bikes by category**,
> So that **I only see the type of bike I need**.

**Acceptance criteria**
1. Given I choose "Mountain", then only mountain bikes are shown.
2. Given I choose "All", then all non-retired bikes are shown.
3. The category filter also works together with the time-window search (US-15).

### US-15 — List bikes available for a time window
- **Epic:** EPIC-04 · **Priority:** Critical · **Points:** 5 · **Dependencies:** US-12, US-02 · **Decisions:** [D-02](project-discussions.md#d-02-should-bike-availability-update-immediately-after-reservation), [D-09](project-discussions.md#d-09-how-should-we-handle-unavailable-bikes)
- *This story is used in the step-by-step walkthrough in [`examples/issue-to-pr-lifecycle.md`](../examples/issue-to-pr-lifecycle.md).*

> As a **customer**,
> I want **to see which bikes are free for my pick-up and return time**,
> So that **I can select a bike for my rental**.

**Acceptance criteria**
1. Given bike 1 has a `reserved` booking from 10:00 to 12:00, when I search 11:00–13:00, then bike 1 is **not** listed.
2. Given the same booking, when I search 12:00–14:00 (starts exactly when the other ends), then bike 1 **is** listed.
3. Given a bike in `maintenance` or `retired`, then it is never listed.
4. Given a `cancelled` reservation, then it does not block the bike.
5. Each listed bike includes `estimatedPrice` for the window (pricing rule D-05).
6. Given `end <= start`, a start in the past, a window longer than 7 days, or missing values, then I get `400` with a clear message.

### US-16 — Check one bike's availability
- **Epic:** EPIC-04 · **Priority:** High · **Points:** 3 · **Dependencies:** US-15

> As a **customer looking at a bike**,
> I want **to check whether that bike is free for my dates and why not if it is not**,
> So that **I can change my dates or choose another bike**.

**Acceptance criteria**
1. Given a free bike, then `available: true` and the estimated price are returned.
2. Given a bike in maintenance, then `available: false` and `reason` explains the status.
3. Given an overlapping reservation, then `available: false` and `reason` is "Bike is already reserved for part of this time".

---

## EPIC-05: Reservation Management

### US-17 — Reserve a bike
- **Epic:** EPIC-05 · **Priority:** Critical · **Points:** 5 · **Dependencies:** US-04, US-15 · **Decisions:** [D-01](project-discussions.md#d-01-should-customers-be-able-to-reserve-bikes-without-registering), [D-05](project-discussions.md#d-05-should-rental-pricing-be-hourly-or-daily)

> As a **logged-in customer**,
> I want **to reserve an available bike for a time window**,
> So that **the bike is guaranteed to be there when I arrive**.

**Acceptance criteria**
1. Given I am logged in and the bike is free, when I reserve it, then I get `201` with status `reserved` and `totalPrice` calculated with rule D-05.
2. Given I am not logged in, then I get `401` and the UI sends me to the login page.
3. Given the bike is in maintenance, then `409`; given the bike does not exist, then `404`.
4. Given the window is invalid (same rules as US-15), then `400`.
5. After reserving, the bike disappears from search results for that window.

### US-18 — Prevent double booking
- **Epic:** EPIC-05 · **Priority:** Critical · **Points:** 5 · **Dependencies:** US-17 · **Decision:** [D-04](project-discussions.md#d-04-how-should-we-prevent-two-customers-from-reserving-the-same-bike)

> As the **shop owner**,
> I want **it to be impossible for two customers to reserve the same bike for overlapping times**,
> So that **we never have to turn away a customer who has a booking**.

**Acceptance criteria**
1. Given a `reserved` booking 10:00–12:00, when another customer requests 11:00–13:00, then `409`.
2. Given 10 requests for the same bike and window arrive at the same moment, then exactly one succeeds and nine get `409`.
3. Given back-to-back bookings (10:00–12:00 and 12:00–14:00), then both succeed.

### US-19 — Cancel a reservation
- **Epic:** EPIC-05 · **Priority:** High · **Points:** 3 · **Dependencies:** US-17 · **Decision:** [D-03](project-discussions.md#d-03-should-cancelled-reservations-release-the-bike-automatically)

> As a **customer**,
> I want **to cancel a reservation I no longer need**,
> So that **I am not charged and someone else can rent the bike**.

**Acceptance criteria**
1. Given my `reserved` booking, when I cancel it, then its status becomes `cancelled` and the bike is immediately available for that window.
2. Given someone else's booking, when I try to cancel it, then I get `404` (we do not reveal that it exists).
3. Given a booking that is already `cancelled`, `active` or `completed`, then I get `409`.
4. Given I am an admin, then I can cancel any `reserved` booking.

### US-20 — Admin views all reservations
- **Epic:** EPIC-05 · **Priority:** Medium · **Points:** 3 · **Dependencies:** US-05, US-17

> As an **admin**,
> I want **to see every reservation with bike, customer, time and status**,
> So that **I can prepare bikes for pick-up and handle customer questions**.

**Acceptance criteria**
1. Given I am an admin, when I call `GET /api/reservations`, then I see all reservations, newest start time first.
2. Given I am a customer, then I get `403`.
3. *(Open for students)* Admin UI page listing reservations with a status filter.

---

## EPIC-06: Rental Management

### US-21 — Start a rental at pick-up
- **Epic:** EPIC-06 · **Priority:** High · **Points:** 3 · **Dependencies:** US-17, US-20

> As an **admin at the counter**,
> I want **to mark a reservation as picked up**,
> So that **the system knows the bike is out on the road**.

**Acceptance criteria**
1. Given a `reserved` booking whose start time is within the next 30 minutes or already passed, when I start it, then status becomes `active` and the actual pick-up time is stored.
2. Given a booking that is `cancelled` or `completed`, then `409`.
3. Given a booking more than 30 minutes before its start time, then `409` "Too early to start this rental".

### US-22 — Complete a rental at return (with late fee)
- **Epic:** EPIC-06 · **Priority:** High · **Points:** 5 · **Dependencies:** US-21 · **Decision:** [D-06](project-discussions.md#d-06-what-happens-when-a-customer-returns-a-bike-late)

> As an **admin at the counter**,
> I want **to record the return of a bike and see any late fee**,
> So that **the bike becomes available again and late returns are charged fairly**.

**Acceptance criteria**
1. Given an `active` rental returned on time or within the 15-minute grace period, when I complete it, then status becomes `completed` and late fee is 0.
2. Given a return 1 h 20 min after `end_time`, then late fee = 2 × hourly rate (every started hour after the grace period), capped at the daily rate per started day.
3. Given a rental that is not `active`, then `409`.

### US-23 — Admin tracks active rentals
- **Epic:** EPIC-06 · **Priority:** Medium · **Points:** 2 · **Dependencies:** US-21

> As an **admin**,
> I want **to see all bikes that are currently out, with overdue ones highlighted**,
> So that **I can contact customers who are late**.

**Acceptance criteria**
1. Given active rentals, then the list shows bike, customer, pick-up time and due time.
2. Given a rental past its `end_time` plus grace period, then it is marked **Overdue**.

---

## EPIC-07: Payment Management

### US-24 — Simulated payment
- **Epic:** EPIC-07 · **Priority:** High · **Points:** 5 · **Dependencies:** US-22 · **Decision:** [D-07](project-discussions.md#d-07-should-payment-be-simulated-or-integrated-with-a-real-gateway)

> As a **customer**,
> I want **to pay for my completed rental**,
> So that **my rental is settled**.

**Acceptance criteria**
1. Given a completed rental, when I pay with a test card number not ending in `0000`, then a payment row with status `succeeded` and amount = rental price + late fee is created.
2. Given a test card number ending in `0000`, then the payment is `failed` and I can try again.
3. Given a rental that is already paid, then `409`.
4. The full card number is never stored or logged; only the last four digits are kept.

### US-25 — Payment receipt
- **Epic:** EPIC-07 · **Priority:** Low · **Points:** 2 · **Dependencies:** US-24

> As a **customer**,
> I want **to see a receipt for each payment**,
> So that **I have proof of what I paid**.

**Acceptance criteria**
1. Given a succeeded payment, then the receipt shows bike, rental times, base price, late fee, total, card last four digits and payment date.
2. Given someone else's payment id, then `404`.

---

## EPIC-08: Customer Dashboard

### US-26 — Rental history
- **Epic:** EPIC-08 · **Priority:** Medium · **Points:** 3 · **Dependencies:** US-17 (US-22, US-24 for full history)

> As a **customer**,
> I want **to see my upcoming, active and past rentals in one place**,
> So that **I can manage upcoming bookings and look up past ones**.

**Acceptance criteria**
1. Given I am logged in, then I see my reservations newest first with bike, times, price and status. *(Implemented)*
2. Upcoming `reserved` bookings have a Cancel button. *(Implemented)*
3. *(Open)* Completed rentals show the payment status and a link to the receipt.

### US-27 — Submit feedback
- **Epic:** EPIC-08 · **Priority:** Low · **Points:** 2 · **Dependencies:** US-22

> As a **customer who completed a rental**,
> I want **to rate the bike from 1 to 5 and leave a comment**,
> So that **the shop can improve its fleet and service**.

**Acceptance criteria**
1. Given my `completed` rental, when I submit a rating 1–5 and an optional comment (max 500 characters), then it is saved.
2. Given a rental that is not completed, or one I already rated, then `409`.
3. Given a rating outside 1–5, then `400`.

---

## EPIC-09: Admin Dashboard

### US-28 — Admin manages customers
- **Epic:** EPIC-09 · **Priority:** Medium · **Points:** 3 · **Dependencies:** US-05

> As an **admin**,
> I want **to see the list of customers and block a customer who abuses the service**,
> So that **blocked customers cannot make new reservations**.

**Acceptance criteria**
1. Given I am an admin, then I see customers with name, email, registration date and number of reservations.
2. Given I block a customer, then their next reservation attempt returns `403` "Account blocked".
3. Password hashes are never included in the response.

### US-29 — Admin basic reports
- **Epic:** EPIC-09 · **Priority:** Medium · **Points:** 5 · **Dependencies:** US-22, US-24

> As the **shop owner**,
> I want **simple reports on revenue and bike usage**,
> So that **I can decide which bikes to buy more of**.

**Acceptance criteria**
1. Given a date range, then the report shows total revenue, number of rentals and average rental duration.
2. The report lists the 5 most-rented bikes and the 5 least-rented bikes in that range.
3. Given a range with no rentals, then totals are 0 (not an error).

---

## EPIC-10: Testing and Deployment

### US-30 — End-to-end integration test suite
- **Epic:** EPIC-10 · **Priority:** High · **Points:** 5 · **Dependencies:** US-17, US-22, US-24

> As a **developer**,
> I want **an automated test that walks through register → search → reserve → pick-up → return → pay**,
> So that **we know the main business flow works before every release**.

**Acceptance criteria**
1. The test runs with `npm test` and in CI without any manual setup.
2. It fails if any step of the main flow returns an unexpected status code.
3. Backend line coverage is at least 80% (`npx jest --coverage`).

### US-31 — Release v1.0
- **Epic:** EPIC-10 · **Priority:** High · **Points:** 3 · **Dependencies:** all Critical and High stories

> As the **product owner**,
> I want **a tagged v1.0 release with complete setup documentation**,
> So that **anyone can install and demo RideEasy**.

**Acceptance criteria**
1. A Git tag `v1.0.0` and a GitHub Release with release notes exist.
2. Following the README on a clean machine results in a running app in under 15 minutes.
3. All Critical and High issues in the "Sprint 4" milestone are closed.
