# Epic Breakdown

An **epic** is a large piece of work that delivers a business capability and is too big for one sprint. It is split into **features** (groups of related behaviour) and **user stories** (one sprint or less). Story details live in [`docs/user-stories.md`](../docs/user-stories.md).

```mermaid
flowchart LR
    E01[EPIC-01 Setup & Architecture] --> E02[EPIC-02 Authentication]
    E01 --> E03[EPIC-03 Bike Management]
    E02 --> E03
    E03 --> E04[EPIC-04 Search & Availability]
    E02 --> E05[EPIC-05 Reservations]
    E04 --> E05
    E05 --> E06[EPIC-06 Rentals]
    E06 --> E07[EPIC-07 Payments]
    E05 --> E08[EPIC-08 Customer Dashboard]
    E07 --> E08
    E06 --> E09[EPIC-09 Admin Dashboard]
    E07 --> E09
    E07 --> E10[EPIC-10 Testing & Deployment]
    E08 --> E10
    E09 --> E10
```

| Epic | Stories | Points | Sprint(s) | Priority |
|------|---------|--------|-----------|----------|
| EPIC-01 Project Setup and Architecture | US-01, US-02 | 8 | 1 | Critical |
| EPIC-02 User Authentication and Authorization | US-03 – US-06 | 10 | 1 | Critical |
| EPIC-03 Bike Management | US-07 – US-11 | 12 | 1 | High |
| EPIC-04 Bike Search and Availability | US-12 – US-16 | 15 | 2 | Critical |
| EPIC-05 Reservation Management | US-17 – US-20 | 16 | 2 | Critical |
| EPIC-06 Rental Management | US-21 – US-23 | 10 | 3 | High |
| EPIC-07 Payment Management | US-24, US-25 | 7 | 3 | High |
| EPIC-08 Customer Dashboard | US-26, US-27 | 5 | 3 | Medium |
| EPIC-09 Admin Dashboard | US-28, US-29 | 8 | 3 | Medium |
| EPIC-10 Testing and Deployment | US-30, US-31 | 8 | 4 | High |
| **Total** | **31 stories** | **99** | | |

---

## EPIC-01: Project Setup and Architecture

- **Description:** Create the repository, folder structure, tooling, CI pipeline, database schema and seed data that every other epic builds on.
- **Business value:** Lets five developers work in parallel from day one. CI catches broken code before it reaches `main`, which is cheaper than finding it in the sprint review.
- **Features:** Repository structure · Lint/test tooling · GitHub Actions CI · PostgreSQL schema · Seed data · Local database with Docker Compose.
- **User stories:** US-01, US-02.
- **Dependencies:** Architecture decisions from Sprint 0 ([`docs/technical-decisions.md`](../docs/technical-decisions.md)).
- **Definition of Done:** A new team member can clone, install and run tests in under 15 minutes; CI runs on every PR; `schema.sql` and `seed.sql` run cleanly on PostgreSQL 16.

## EPIC-02: User Authentication and Authorization

- **Description:** Customers register and log in; admins log in with seeded accounts. The API knows who is calling and what they may do.
- **Business value:** Reservations need an accountable customer (decision D-01). Admin-only functions protect prices and customer data.
- **Features:** Registration · Login with JWT · Current-user endpoint · Role-based authorization · Logout.
- **User stories:** US-03, US-04, US-05, US-06.
- **Dependencies:** EPIC-01 (users table).
- **Definition of Done:** Passwords stored only as bcrypt hashes; every protected endpoint returns 401 without a token and 403 for the wrong role; tests cover both.

## EPIC-03: Bike Management

- **Description:** Admins maintain the fleet: add bikes, edit details and rates, manage categories, send bikes to maintenance and retire them.
- **Business value:** An accurate catalogue with correct prices is the basis of every rental. Maintenance status keeps unsafe bikes off the road.
- **Features:** Add bike · Edit bike & pricing · Retire bike (soft delete) · Category management · Maintenance status.
- **User stories:** US-07, US-08, US-09, US-10, US-11.
- **Dependencies:** EPIC-02 (admin role).
- **Definition of Done:** All admin bike endpoints are documented in Swagger, reject non-admins and validate input; the admin UI can add, toggle maintenance and retire bikes.

## EPIC-04: Bike Search and Availability

- **Description:** Customers browse bikes, filter by category, and find bikes that are free for a specific pick-up and return time, with a price estimate.
- **Business value:** This is the customer's first experience of the product. Accurate availability prevents disappointment at the counter.
- **Features:** Bike list · Bike details · Category filter · Time-window availability search · Single-bike availability check.
- **User stories:** US-12, US-13, US-14, US-15, US-16.
- **Dependencies:** EPIC-03 (bikes exist), EPIC-01 (reservations table for overlap checks).
- **Definition of Done:** Overlap rule (`existing.start < requested.end AND existing.end > requested.start`) is unit-tested including the back-to-back edge case; search response time under 500 ms with seed data.

## EPIC-05: Reservation Management

- **Description:** Logged-in customers reserve a bike for a time window and can cancel; the system guarantees that no bike is double-booked; admins can see all reservations.
- **Business value:** Reservations are the core revenue driver. A double booking means an angry customer and a lost sale.
- **Features:** Create reservation · Price calculation · Double-booking prevention · Cancellation · Admin reservation list.
- **User stories:** US-17, US-18, US-19, US-20.
- **Dependencies:** EPIC-02 (identity), EPIC-04 (availability rule).
- **Definition of Done:** Concurrency test proves only one of N simultaneous requests succeeds; cancellation immediately frees the bike.

## EPIC-06: Rental Management

- **Description:** A reservation becomes an **active rental** when the customer picks up the bike and a **completed rental** when it is returned. Late returns get a late fee.
- **Business value:** Tracks where every bike is and charges correctly for late returns.
- **Features:** Start rental · Complete rental · Late-fee calculation · Active/overdue rental list.
- **User stories:** US-21, US-22, US-23.
- **Dependencies:** EPIC-05.
- **Definition of Done:** Status transitions follow `reserved → active → completed` only; late fee rule D-06 is unit-tested.

## EPIC-07: Payment Management

- **Description:** Customers pay for completed rentals through a **simulated** payment provider and receive a receipt.
- **Business value:** Demonstrates the payment flow without the cost and legal requirements of a real gateway (decision D-07).
- **Features:** Simulated card payment · Failure simulation · Receipt.
- **User stories:** US-24, US-25.
- **Dependencies:** EPIC-06 (final amount is known only after return).
- **Definition of Done:** No full card number is stored or logged; failed payments can be retried; paid rentals cannot be paid twice.

## EPIC-08: Customer Dashboard

- **Description:** One page where customers see upcoming, active and past rentals, cancel upcoming ones, view receipts and leave feedback.
- **Business value:** Self-service reduces phone calls to the shop; feedback guides fleet decisions.
- **Features:** Rental history · Cancel from dashboard · Feedback.
- **User stories:** US-26, US-27.
- **Dependencies:** EPIC-05, EPIC-06, EPIC-07.
- **Definition of Done:** Customers only ever see their own data (tested).

## EPIC-09: Admin Dashboard

- **Description:** Admin pages for customers, reservations, active rentals and simple reports.
- **Business value:** Gives the owner the information needed to run the shop day to day.
- **Features:** Customer list & blocking · Reports (revenue, usage, top bikes).
- **User stories:** US-28, US-29 (plus admin UI parts of US-20 and US-23).
- **Dependencies:** EPIC-06, EPIC-07.
- **Definition of Done:** Reports match a hand-calculated example in the tests.

## EPIC-10: Testing and Deployment

- **Description:** End-to-end tests of the main flow, coverage targets, final documentation and the v1.0 release.
- **Business value:** Confidence that the product works as a whole, not only feature by feature.
- **Features:** End-to-end test · Coverage report · Release notes · Tagged release.
- **User stories:** US-30, US-31.
- **Dependencies:** All other epics.
- **Definition of Done:** `v1.0.0` tag and GitHub Release published; README setup verified on a clean machine by someone who did not write it.
