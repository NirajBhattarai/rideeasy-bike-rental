# Product Backlog

The product backlog is the **ordered** list of everything the team might build. The Product Owner owns the order; the team owns the estimates. Items at the top are small, clear and ready; items at the bottom can be rough.

- Story details and acceptance criteria: [`docs/user-stories.md`](../docs/user-stories.md)
- Epics: [`epic-breakdown.md`](epic-breakdown.md)
- Sprint allocation: [`sprint-planning.md`](sprint-planning.md)

## How to read the task IDs

`T-15.2` means **task 2 of user story US-15**. Every task maps to exactly one story, so you can always trace a commit back to the business need:

```
EPIC-04 → US-15 → T-15.1 → issue #<n> → branch feature/<n>-list-available-bikes → PR → merge
```

Area codes: **DB** database · **BE** backend · **FE** frontend · **TEST** tests · **DOC** documentation · **OPS** DevOps/CI.

A task should be completable by one person in **half a day to two days**. "Build backend" is not a task; "Add `GET /api/bikes/available` route with query validation" is.

---

## Sprint 0 — planning work items (not user stories)

| ID | Work item | Owner role | Output |
|----|-----------|-----------|--------|
| P-01 | Project kickoff meeting | Project manager | [`meeting-notes/sprint-0-kickoff.md`](meeting-notes/sprint-0-kickoff.md), [`project-charter.md`](project-charter.md) |
| P-02 | Requirement analysis | Product owner + team | [`docs/functional-requirements.md`](../docs/functional-requirements.md), [`docs/non-functional-requirements.md`](../docs/non-functional-requirements.md) |
| P-03 | Write user stories and backlog | Product owner | [`docs/user-stories.md`](../docs/user-stories.md), this file |
| P-04 | Architecture design | Tech lead | [`docs/system-architecture.md`](../docs/system-architecture.md), [`docs/technical-decisions.md`](../docs/technical-decisions.md) |
| P-05 | GitHub setup: labels, milestones, project board | Scrum master | [`docs/github-projects-guide.md`](../docs/github-projects-guide.md) |

---

## Ordered backlog with task breakdown

### 1. US-01 Repository skeleton and CI — Critical · 3 pts · Sprint 1
| Task | Area | Description |
|------|------|-------------|
| T-01.1 | OPS | Create `backend/`, `frontend/`, `database/` folders, root `.gitignore`, `LICENSE`, README skeleton |
| T-01.2 | BE | Initialise Express app with `/api/health`, ESLint flat config, Jest config, `npm run lint/test` scripts |
| T-01.3 | FE | Scaffold Vite + React app with ESLint and Vitest |
| T-01.4 | OPS | GitHub Actions workflow running lint, tests and build for backend and frontend |
| T-01.5 | DOC | Write `CONTRIBUTING.md` (branch, commit and PR conventions) |

### 2. US-02 Database schema and seed data — Critical · 5 pts · Sprint 1
| Task | Area | Description |
|------|------|-------------|
| T-02.1 | DB | Write `schema.sql` for `users`, `categories`, `bikes`, `reservations` with CHECK constraints and indexes |
| T-02.2 | DB | Write `seed.sql` with 2 demo users, 4 categories, 8 bikes, 1 reservation |
| T-02.3 | OPS | Add `docker-compose.yml` that loads schema and seed into PostgreSQL 16 |
| T-02.4 | OPS | CI job that runs both SQL files on a real PostgreSQL service |
| T-02.5 | DOC | ER diagram and table descriptions in `docs/database-design.md` |

### 3. US-03 Customer registration — Critical · 3 pts · Sprint 1
| Task | Area | Description |
|------|------|-------------|
| T-03.1 | BE | Reusable validation helper that collects all errors and throws `HttpError(400)` |
| T-03.2 | BE | `POST /api/auth/register` with bcrypt hashing and duplicate-email check |
| T-03.3 | TEST | Integration tests: success, duplicate email (409), all validation errors (400) |
| T-03.4 | FE | Registration form with error display |

### 4. US-04 Login — Critical · 3 pts · Sprint 1
| Task | Area | Description |
|------|------|-------------|
| T-04.1 | BE | `POST /api/auth/login` issuing a JWT (2 h expiry) |
| T-04.2 | BE | `authenticate` middleware and `GET /api/auth/me` |
| T-04.3 | TEST | Tests: correct login, wrong password, missing and tampered token |
| T-04.4 | FE | Login form; store token; `api()` helper adds `Authorization` header |

### 5. US-12 Browse bikes — Critical · 3 pts · Sprint 2
| Task | Area | Description |
|------|------|-------------|
| T-12.1 | BE | `GET /api/bikes` joining category, excluding retired bikes |
| T-12.2 | TEST | Integration test for list shape and retired exclusion |
| T-12.3 | FE | Bike table on the home page (works without login) |

### 6. US-15 List bikes available for a time window — Critical · 5 pts · Sprint 2
| Task | Area | Description |
|------|------|-------------|
| T-15.1 | BE | `overlaps()` and `validateWindow()` in `services/availability.js` with unit tests |
| T-15.2 | BE | `calculatePrice()` in `services/pricing.js` implementing rule D-05, with unit tests |
| T-15.3 | BE | `GET /api/bikes/available?start&end[&category]` route |
| T-15.4 | TEST | Integration tests: overlap excluded, back-to-back included, maintenance excluded, 400 on bad input |
| T-15.5 | FE | Pick-up/return search form; show estimated price |
| T-15.6 | DOC | Swagger entry and `docs/api-documentation.md` section |

### 7. US-17 Reserve a bike — Critical · 5 pts · Sprint 2
| Task | Area | Description |
|------|------|-------------|
| T-17.1 | BE | `POST /api/reservations` (auth required) storing `total_price` |
| T-17.2 | TEST | Tests: success, 401, 404 unknown bike, 409 maintenance, 400 past start |
| T-17.3 | FE | Reserve button on search results; redirect to login if needed |
| T-17.4 | DOC | Swagger entry |

### 8. US-18 Prevent double booking — Critical · 5 pts · Sprint 2
| Task | Area | Description |
|------|------|-------------|
| T-18.1 | BE | Wrap reservation creation in a transaction with `SELECT … FOR UPDATE` on the bike row (D-04) |
| T-18.2 | TEST | Integration tests for overlapping and back-to-back requests |
| T-18.3 | TEST | Concurrency smoke test on real PostgreSQL: 10 parallel requests → exactly one 201 |
| T-18.4 | DOC | Record the decision in `docs/technical-decisions.md` |

### 9. US-05 Role-based access for admins — High · 3 pts · Sprint 1
| Task | Area | Description |
|------|------|-------------|
| T-05.1 | BE | `requireRole('admin')` middleware |
| T-05.2 | TEST | 403 tests for each admin endpoint |
| T-05.3 | FE | Hide admin navigation for customers |

### 10. US-07 Admin adds a bike — High · 3 pts · Sprint 1
| Task | Area | Description |
|------|------|-------------|
| T-07.1 | BE | `POST /api/bikes` with validation and category existence check |
| T-07.2 | TEST | Tests: 201, 400 bad rate, 400 unknown category, 403 customer |
| T-07.3 | FE | "Add a bike" form on the admin page |

### 11. US-08 Admin edits bike details and pricing — High · 2 pts · Sprint 1
| Task | Area | Description |
|------|------|-------------|
| T-08.1 | BE | `PATCH /api/bikes/:id` updating only the fields sent |
| T-08.2 | TEST | Tests: partial update, empty body 400, unknown id 404 |

### 12. US-11 Admin puts a bike into maintenance — High · 2 pts · Sprint 1
| Task | Area | Description |
|------|------|-------------|
| T-11.1 | BE | Allow `status` in `PATCH /api/bikes/:id`, validated against the allowed list |
| T-11.2 | TEST | Maintenance bike excluded from search and reservation |
| T-11.3 | FE | "Send to maintenance / Mark available" toggle on admin page |

### 13. US-13 View bike details — High · 2 pts · Sprint 2
| Task | Area | Description |
|------|------|-------------|
| T-13.1 | BE | `GET /api/bikes/:id` with 400/404 handling |
| T-13.2 | TEST | Tests for 200, 400, 404 |
| T-13.3 | FE | *(Open)* Bike details panel |

### 14. US-16 Check one bike's availability — High · 3 pts · Sprint 2
| Task | Area | Description |
|------|------|-------------|
| T-16.1 | BE | `GET /api/bikes/:id/availability` returning `available`, `reason`, `estimatedPrice` |
| T-16.2 | TEST | Tests for free, maintenance and overlapping cases |
| T-16.3 | FE | *(Open)* "Check this bike" button in the details panel |

### 15. US-19 Cancel a reservation — High · 3 pts · Sprint 2
| Task | Area | Description |
|------|------|-------------|
| T-19.1 | BE | `PATCH /api/reservations/:id/cancel` with owner/admin check and status rule |
| T-19.2 | TEST | Tests: owner cancels, other customer 404, double cancel 409, bike freed |
| T-19.3 | FE | Cancel button on "My reservations" |

### 16. US-21 Start a rental at pick-up — High · 3 pts · Sprint 3
| Task | Area | Description |
|------|------|-------------|
| T-21.1 | DB | Add `picked_up_at`, `returned_at`, `late_fee` columns to `reservations` (migration script) |
| T-21.2 | BE | `PATCH /api/reservations/:id/start` (admin) with the 30-minute rule |
| T-21.3 | TEST | Tests for valid start, too early, wrong status |
| T-21.4 | FE | "Start rental" button in admin reservation list |

### 17. US-22 Complete a rental at return — High · 5 pts · Sprint 3
| Task | Area | Description |
|------|------|-------------|
| T-22.1 | BE | `calculateLateFee()` service implementing D-06, with unit tests |
| T-22.2 | BE | `PATCH /api/reservations/:id/complete` (admin) |
| T-22.3 | TEST | Integration tests: on time, within grace, 1 h 20 min late |
| T-22.4 | FE | "Complete rental" button showing the late fee |

### 18. US-24 Simulated payment — High · 5 pts · Sprint 3
| Task | Area | Description |
|------|------|-------------|
| T-24.1 | DB | `payments` table (see `docs/database-design.md`) |
| T-24.2 | BE | `services/paymentGateway.js` fake provider (card ending `0000` fails) |
| T-24.3 | BE | `POST /api/reservations/:id/payments` storing only last four digits |
| T-24.4 | TEST | Tests: success, failure then retry, already paid 409, card number not stored |
| T-24.5 | FE | Payment form for completed rentals |

### 19. US-30 End-to-end integration test suite — High · 5 pts · Sprint 4
| Task | Area | Description |
|------|------|-------------|
| T-30.1 | TEST | Full-flow test: register → search → reserve → start → complete → pay |
| T-30.2 | OPS | Add coverage report to CI and fail under 80% |
| T-30.3 | TEST | Fix gaps found by the coverage report |

### 20. US-31 Release v1.0 — High · 3 pts · Sprint 4
| Task | Area | Description |
|------|------|-------------|
| T-31.1 | DOC | Final README review on a clean machine |
| T-31.2 | DOC | Release notes listing epics and known limitations |
| T-31.3 | OPS | Tag `v1.0.0` and publish GitHub Release |

### 21. US-06 Logout — Medium · 1 pt · Sprint 1
| Task | Area | Description |
|------|------|-------------|
| T-06.1 | FE | Log-out button that clears the stored token |

### 22. US-09 Admin retires a bike — Medium · 2 pts · Sprint 1
| Task | Area | Description |
|------|------|-------------|
| T-09.1 | BE | `DELETE /api/bikes/:id` sets status `retired` |
| T-09.2 | TEST | Retired bike hidden from list and search |
| T-09.3 | FE | "Retire" button on admin page |

### 23. US-10 Admin manages categories — Medium · 3 pts · Sprint 1
| Task | Area | Description |
|------|------|-------------|
| T-10.1 | BE | `GET /api/categories` and `POST /api/categories` (admin) |
| T-10.2 | TEST | Tests: create, duplicate 409, sorted list |
| T-10.3 | FE | Category dropdowns on search and admin forms |

### 24. US-14 Filter bikes by category — Medium · 2 pts · Sprint 2
| Task | Area | Description |
|------|------|-------------|
| T-14.1 | BE | `?category=` filter on `/api/bikes` and `/api/bikes/available` |
| T-14.2 | TEST | Filter test |
| T-14.3 | FE | Category dropdown filter |

### 25. US-20 Admin views all reservations — Medium · 3 pts · Sprint 2
| Task | Area | Description |
|------|------|-------------|
| T-20.1 | BE | `GET /api/reservations` (admin) |
| T-20.2 | TEST | 403 for customers, full list for admin |
| T-20.3 | FE | *(Open)* Admin reservations page with status filter |

### 26. US-23 Admin tracks active rentals — Medium · 2 pts · Sprint 3
| Task | Area | Description |
|------|------|-------------|
| T-23.1 | BE | `?status=active` filter and computed `overdue` flag |
| T-23.2 | FE | Active rentals view with overdue highlight |

### 27. US-26 Rental history — Medium · 3 pts · Sprint 3
| Task | Area | Description |
|------|------|-------------|
| T-26.1 | BE | `GET /api/reservations/me` (done in Sprint 2) |
| T-26.2 | FE | "My reservations" page (done in Sprint 2) |
| T-26.3 | FE | Show payment status and receipt link for completed rentals |

### 28. US-28 Admin manages customers — Medium · 3 pts · Sprint 3
| Task | Area | Description |
|------|------|-------------|
| T-28.1 | DB | Add `blocked` boolean to `users` |
| T-28.2 | BE | `GET /api/users` and `PATCH /api/users/:id/block` (admin) |
| T-28.3 | BE | Reject reservations from blocked customers with 403 |
| T-28.4 | FE | Customer list page with Block/Unblock |

### 29. US-29 Admin basic reports — Medium · 5 pts · Sprint 3
| Task | Area | Description |
|------|------|-------------|
| T-29.1 | BE | `GET /api/reports/summary?from&to` (revenue, count, average duration) |
| T-29.2 | BE | Top/bottom 5 bikes query |
| T-29.3 | TEST | Report test against a hand-calculated data set |
| T-29.4 | FE | Reports page |

### 30. US-25 Payment receipt — Low · 2 pts · Sprint 3
| Task | Area | Description |
|------|------|-------------|
| T-25.1 | BE | `GET /api/payments/:id` (owner only) |
| T-25.2 | FE | Receipt view |

### 31. US-27 Submit feedback — Low · 2 pts · Sprint 3
| Task | Area | Description |
|------|------|-------------|
| T-27.1 | DB | `feedback` table with rating CHECK 1–5 and unique `reservation_id` |
| T-27.2 | BE | `POST /api/reservations/:id/feedback` |
| T-27.3 | FE | Rating form on completed rentals |

---

## Backlog statistics

| Metric | Value |
|--------|-------|
| Epics | 10 |
| User stories | 31 |
| Development tasks | 105 |
| Sprint 0 planning work items | 5 |
| Total story points | 99 |

## Icebox (ideas not planned for v1.0)

Items that came up in discussions but were deliberately left out (see [`docs/project-scope.md`](../docs/project-scope.md)):

- Real payment gateway (Stripe, PayPal) — decision D-07.
- Guest reservations without an account — decision D-01.
- Email/SMS notifications for upcoming pick-ups.
- Multiple shop locations.
- Mobile app.
- Database-level `EXCLUDE` constraint for double booking — noted as a future hardening in D-04.
