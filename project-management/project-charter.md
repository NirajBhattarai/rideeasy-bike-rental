# Project Charter — RideEasy Bike Rental Management System

> Educational simulation. "RideEasy" is a fictional company; the people named are roles, not real people.

| Item | Value |
|------|-------|
| Project name | RideEasy – Bike Rental Management System |
| Project sponsor | Owner of RideEasy (fictional bike rental shop) |
| Product owner | Shop operations manager (played by the instructor) |
| Project manager / Scrum master | Student team member (rotates each sprint) |
| Team | 4–6 student developers |
| Start (sample) | Monday 4 January 2027 |
| Target release (sample) | Friday 26 February 2027 (v1.0.0) |
| Methodology | Scrum: Sprint 0 + three 2-week sprints + 1-week release sprint |
| Repository | `rideeasy-bike-rental` on GitHub (public) |

## 1. Background

RideEasy rents 40 bikes from one shop. Bookings are taken by phone and written in a paper diary. In the last season the shop recorded 23 double bookings, lost track of which bikes were in repair, and could not answer "how much did we earn from e-bikes last month?". See [`docs/problem-statement.md`](../docs/problem-statement.md).

## 2. Objectives (SMART)

1. **Online reservations:** customers can find and reserve an available bike online by the end of Sprint 2.
2. **Zero double bookings:** the system rejects 100% of overlapping reservations, proven by an automated concurrency test.
3. **Fleet control:** admins can add, re-price, retire and send bikes to maintenance without developer help by the end of Sprint 1.
4. **Rental lifecycle and payment:** pick-up, return, late fee and (simulated) payment are recorded by the end of Sprint 3.
5. **Quality:** v1.0 ships with ≥ 80% backend test coverage and a README that a newcomer can follow in under 15 minutes.

## 3. Scope

**In scope:** customer registration/login; bike catalogue and categories; availability search; reservations and cancellation; rental start/return with late fees; simulated payments; customer and admin dashboards; basic reports; automated tests; CI.

**Out of scope for v1.0:** real payment gateway, mobile apps, multiple shop locations, notifications (email/SMS), guest checkout, loyalty programme. Details in [`docs/project-scope.md`](../docs/project-scope.md).

## 4. Deliverables

| Deliverable | Sprint |
|-------------|--------|
| Requirements, user stories, architecture, backlog, GitHub setup | 0 |
| Auth + bike management (API + UI) | 1 |
| Search, availability, reservations (API + UI) | 2 |
| Rentals, payments, dashboards, reports | 3 |
| End-to-end tests, documentation, v1.0.0 release | 4 |

## 5. Milestones

See [`milestones.md`](milestones.md): M0 08 Jan · M1 22 Jan · M2 05 Feb · M3 19 Feb · M4 26 Feb 2027 (sample dates).

## 6. Stakeholders

| Stakeholder | Interest | Involvement |
|-------------|----------|-------------|
| Shop owner (sponsor) | Revenue, fewer mistakes | Sprint reviews, final sign-off |
| Counter staff (admins) | Fast, simple daily operations | Requirements interviews, UI feedback |
| Customers | Easy booking, fair prices | Personas, usability feedback |
| Development team | Learn professional workflow, ship working software | Daily |
| Instructor | Assess process and product | Plays product owner; reviews PRs |

## 7. Constraints and assumptions

- **Constraints:** 8 weeks; ~10 hours per student per week; free tools only (GitHub Free, PostgreSQL, Node.js); public repository, so no real customer data and no secrets.
- **Assumptions:** one shop and one time zone; customers have an email address; payment is simulated (D-07).

## 8. High-level risks

Top risks are R-01 (Git inexperience), R-02 (over-optimistic estimates), R-03 (double booking), R-04 (scope creep) and R-08 (leaked secrets). Full list in [`risk-register.md`](risk-register.md).

## 9. Success criteria

- All Critical and High user stories done and demonstrated.
- CI green on `main` at release.
- Every merged change went through an issue → branch → PR → review flow (visible in GitHub history).
- Sponsor signs off at the final review.

## 10. Approval

| Role | Name | Date |
|------|------|------|
| Sponsor | *(instructor fills in)* | |
| Product owner | *(instructor fills in)* | |
| Scrum master | *(student fills in)* | |
