# Project Scope

Scope says what the project **will** and **will not** deliver. Writing down what is *out* of scope is as important as what is in, because it is the main defence against scope creep (risk R-04).

## In scope for v1.0

| Area | Included | Epic |
|------|----------|------|
| Accounts | Customer self-registration, login/logout, admin accounts created by seed/DBA, role-based access | EPIC-02 |
| Fleet | Add/edit/retire bikes, hourly and daily rates, maintenance status, categories (create + list) | EPIC-03 |
| Search | Browse, filter by category, bike details, availability for a time window with price estimate | EPIC-04 |
| Reservations | Reserve (max 7 days, future start), cancel while `reserved`, no double booking, admin list | EPIC-05 |
| Rentals | Start at pick-up, complete at return, late fee with 15-minute grace | EPIC-06 |
| Payments | **Simulated** card payment, failure simulation, receipt | EPIC-07 |
| Customer dashboard | Reservation/rental history, cancel, feedback | EPIC-08 |
| Admin dashboard | Customer list and blocking, basic revenue/usage report | EPIC-09 |
| Quality | Unit, integration and end-to-end tests, CI, Swagger docs, README | EPIC-10 |

## Out of scope for v1.0

| Item | Reason | Where it went |
|------|--------|---------------|
| Real payment gateway (Stripe, PayPal) | Cost, PCI compliance, legal; not needed to learn the flow | Decision D-07; icebox |
| Guest reservations without an account | Accountability and no-show risk | Decision D-01 |
| Renaming/deleting categories | Rare; can be done in the database by the tech lead | Icebox |
| Email/SMS notifications | Needs an external provider and credentials | Icebox |
| Multiple shop locations | One shop today | Icebox |
| Mobile apps | Responsive web is enough for v1.0 | Icebox |
| Deposits and damage handling | Business rules not yet defined | Icebox |
| Password reset by email | Needs email provider | Icebox (admins reset manually) |
| Internationalisation | Single-language shop | Icebox |

## Assumptions

1. One shop, one time zone. The API stores and exchanges UTC; the browser shows local time.
2. Every customer has a unique email address.
3. Bikes are rented individually (no group bookings).
4. Prices are in one currency; tax is included in the rates.

## Constraints

- 8-week timeline; ~10 hours per student per week.
- Free tools only; public repository (no secrets or real personal data).
- Must run on a student laptop (Node.js 20+, PostgreSQL 14+ or Docker).

## How scope changes are handled

1. Anyone may propose a change in **Discussions → Ideas**.
2. The product owner decides whether it goes into the backlog, and where.
3. If something enters the **current** sprint, something of equal size leaves it. The sprint's points must stay roughly the same.
4. The change is recorded in the sprint review notes.
