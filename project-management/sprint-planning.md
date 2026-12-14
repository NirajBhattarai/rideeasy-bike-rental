# Sprint Planning

> **Sample plan.** Dates match the illustrative schedule in [`gantt-chart.md`](gantt-chart.md) (start Monday 4 January 2027).

## Sprint calendar

The course runs for **8 weeks**. Sprints 1–3 are the standard **two-week** sprints. Sprint 0 (planning) and Sprint 4 (release hardening) are **one week** each, so the whole plan fits in 8 weeks:

| Sprint | Weeks | Dates (sample) | Length | Theme | Points | GitHub Milestone |
|--------|-------|----------------|--------|-------|--------|------------------|
| Sprint 0 | 1 | 04 Jan – 08 Jan | 1 week | Kickoff and planning | — (planning items P-01 – P-05) | Sprint 0 – Kickoff & Planning |
| Sprint 1 | 2–3 | 11 Jan – 22 Jan | 2 weeks | Authentication and bike management | 30 | Sprint 1 – Authentication & Bike Management |
| Sprint 2 | 4–5 | 25 Jan – 05 Feb | 2 weeks | Search, availability and reservations | 31 | Sprint 2 – Search, Availability & Reservations |
| Sprint 3 | 6–7 | 08 Feb – 19 Feb | 2 weeks | Rentals, payments and admin dashboard | 30 | Sprint 3 – Rentals, Payments & Admin |
| Sprint 4 | 8 | 22 Feb – 26 Feb | 1 week | Testing, integration and release | 8 + bug fixes | Sprint 4 – Testing & v1.0 Release |

**Why ~30 points per two-week sprint?** A team of 5 student developers working about 10 hours a week each delivers roughly 15 points a week. Sprint 1's real velocity is used to re-check this in the Sprint 2 planning meeting (see [`meeting-notes/sprint-1-review.md`](meeting-notes/sprint-1-review.md)).

## Milestone vs. sprint: they are not the same thing

| | Sprint (Scrum concept) | GitHub Milestone (GitHub feature) |
|---|---|---|
| What it is | A fixed time-box with a goal, planning, daily stand-ups, review and retrospective | A named group of issues/PRs with an optional due date and a % complete bar |
| Who runs it | The team, through Scrum events | Nobody. It is just a container |
| Goal and ceremonies | Required | Not supported. GitHub does not know about sprint goals, stand-ups, reviews or retros |
| Velocity / burndown | Core part of Scrum | Not built in. Milestones only show `closed / total` issues |
| Carry-over of unfinished work | Discussed in review and planning | Manual: you move open issues to the next milestone yourself |

In this project we **use one milestone per sprint** to group the sprint's issues and see progress. The Scrum events themselves happen in meetings, recorded in `meeting-notes/`. GitHub Projects also offers an **Iteration** field that is closer to a sprint (it has start/end dates and "current iteration" filters). See [`docs/github-projects-guide.md`](../docs/github-projects-guide.md) for when to use it.

## Team Definition of Done (all sprints)

A sprint backlog item is done when it meets the story-level DoD in [`docs/user-stories.md`](../docs/user-stories.md#shared-definition-of-done-applies-to-every-story). A **sprint** is done when:

1. Every committed issue is closed **or** explicitly moved to the next milestone with a comment explaining why.
2. `main` is green in CI.
3. The sprint review demo ran from `main`, not from someone's local branch.
4. The retrospective produced at least one action item with an owner.

---

## Sprint 0 — Kickoff and planning (Week 1)

**Sprint goal:** *By Friday the team agrees on what RideEasy is, how it will be built, and has a prioritised, estimated backlog and a working GitHub setup.*

**Sprint backlog**

| Item | Description | Owner role |
|------|-------------|-----------|
| P-01 | Kickoff meeting, project charter | Project manager |
| P-02 | Functional and non-functional requirements | Product owner |
| P-03 | User stories with acceptance criteria and estimates | Product owner + team |
| P-04 | Architecture and technology decisions | Tech lead |
| P-05 | Labels, milestones, issue templates, project board | Scrum master |

**Issues included:** one `type:task` issue per P-item (illustrative: `[TASK] P-03 Write user stories`), all in milestone *Sprint 0*.

**Expected deliverables:** project charter, requirements documents, 31 user stories, architecture document, 10 decision records, GitHub board with all stories in **Backlog**.

**Dependencies:** none. This sprint unblocks everything else.

**Definition of Done:** every Sprint 1 story is in **Ready**: acceptance criteria written, estimated, and no open questions.

**Sprint review agenda (Fri, 30 min):** walk through user stories (10 min) · architecture diagram (10 min) · show the board (5 min) · confirm Sprint 1 scope (5 min).

**Retrospective questions:** Did everyone understand the product by Wednesday? Were estimation sessions productive? Is anyone unsure how to use the board?

---

## Sprint 1 — Authentication and bike management (Weeks 2–3)

**Sprint goal:** *A customer can register and log in, and an admin can add, edit, retire and put bikes into maintenance through the API and a simple admin page.*

**Sprint backlog (30 points)**

| Story | Title | Points | Gantt |
|-------|-------|--------|-------|
| US-01 | Repository skeleton and CI | 3 | s101 |
| US-02 | Database schema and seed data | 5 | s102 |
| US-03 | Customer registration | 3 | s103 |
| US-04 | Login | 3 | s103, s106 |
| US-05 | Role-based access for admins | 3 | s105 |
| US-06 | Logout | 1 | s106 |
| US-07 | Admin adds a bike | 3 | s107, s108 |
| US-08 | Admin edits bike details and pricing | 2 | s107 |
| US-09 | Admin retires a bike | 2 | s107, s108 |
| US-10 | Admin manages categories | 3 | s107 |
| US-11 | Admin puts a bike into maintenance | 2 | s107, s108 |

**Issues included:** EPIC-01, EPIC-02 and EPIC-03 epic issues plus the 11 story issues above and their task issues, all in milestone *Sprint 1*.

**Expected deliverables:** CI pipeline; schema + seed; `/api/auth/*`, `/api/bikes` (admin write operations), `/api/categories`; login/register UI; admin bike page.

**Dependencies:** Sprint 0 complete. Inside the sprint: US-02 → US-03 → US-04 → US-05 → US-07 … (see [`task-dependencies.md`](task-dependencies.md)).

**Definition of Done:** team DoD + an admin can log in with the seeded account and add a bike in the UI during the demo.

**Sprint review agenda (Fri 22 Jan, 45 min):** sprint goal recap (5) · demo: register, log in, admin adds a bike, puts it in maintenance, retires it (20) · velocity vs. plan (5) · backlog changes from stakeholder feedback (10) · confirm Sprint 2 goal (5).

**Retrospective questions:** Were PRs reviewed within one working day? Did anyone get blocked waiting for the schema? Were tasks small enough? What should we start, stop and continue doing?

---

## Sprint 2 — Search, availability and reservations (Weeks 4–5)

**Sprint goal:** *A customer can find bikes that are free for their dates, see the price, reserve one, and cancel it. A bike can never be double-booked.*

**Sprint backlog (31 points)**

| Story | Title | Points | Gantt |
|-------|-------|--------|-------|
| US-12 | Browse bikes | 3 | s212 |
| US-13 | View bike details | 2 | s212 |
| US-14 | Filter bikes by category | 2 | s212 |
| US-15 | List bikes available for a time window | 5 | s215, s216 |
| US-16 | Check one bike's availability | 3 | s215 |
| US-17 | Reserve a bike | 5 | s217, s220 |
| US-18 | Prevent double booking | 5 | s217 |
| US-19 | Cancel a reservation | 3 | s219, s220 |
| US-20 | Admin views all reservations | 3 | s219 |

**Issues included:** EPIC-04 and EPIC-05 epic issues plus the 9 stories above and their tasks, in milestone *Sprint 2*. Plus any bugs carried from Sprint 1.

**Expected deliverables:** search page with date-time pickers; reservation and cancellation flow; concurrency-safe booking; Swagger docs for all endpoints.

**Dependencies:** US-07 (bikes exist), US-04 (login). Discussions D-02, D-03, D-04, D-05 and D-09 must be decided before the stories start (they were decided in Sprint 1, see [`docs/project-discussions.md`](../docs/project-discussions.md)).

**Definition of Done:** team DoD + the concurrency test (T-18.3) passes on real PostgreSQL.

**Sprint review agenda (Fri 5 Feb, 45 min):** goal recap (5) · demo: search, reserve, try to double-book from a second browser and get rejected, cancel, re-reserve (20) · velocity (5) · feedback (10) · Sprint 3 preview (5).

**Retrospective questions:** Was the double-booking discussion (D-04) resolved early enough? Did the review checklist catch real problems? Did the board reflect reality every day?

---

## Sprint 3 — Rentals, payments and admin dashboard (Weeks 6–7)

**Sprint goal:** *A reservation can be picked up, returned (with a late fee if needed) and paid through the simulated gateway, and an admin can see customers, active rentals and a basic report.*

**Sprint backlog (30 points)**

| Story | Title | Points | Gantt |
|-------|-------|--------|-------|
| US-21 | Start a rental at pick-up | 3 | s321 |
| US-22 | Complete a rental at return (with late fee) | 5 | s321 |
| US-23 | Admin tracks active rentals | 2 | s321 |
| US-24 | Simulated payment | 5 | s324 |
| US-25 | Payment receipt | 2 | s324 |
| US-26 | Rental history | 3 | s326 |
| US-27 | Submit feedback | 2 | s326 |
| US-28 | Admin manages customers | 3 | s328 |
| US-29 | Admin basic reports | 5 | s328 |

**Issues included:** EPIC-06 – EPIC-09 epic issues plus the stories above, in milestone *Sprint 3*.

**Expected deliverables:** rental lifecycle endpoints, `payments` and `feedback` tables, fake payment gateway, customer dashboard, admin customers/rentals/report pages.

**Dependencies:** EPIC-05 complete. Decisions D-06 (late returns) and D-07 (simulated payment) are prerequisites.

**Definition of Done:** team DoD + no full card number appears in the database or logs (checked by a test).

**Sprint review agenda (Fri 19 Feb, 45 min):** goal recap (5) · demo: full flow from reservation to receipt, late return example, admin report (25) · velocity and release readiness (10) · scope for Sprint 4 (5).

**Retrospective questions:** Did testing keep up with features, or did it pile up at the end? Which story was estimated worst and why? Are we ready to freeze features?

---

## Sprint 4 — Testing, integration and release (Week 8)

**Sprint goal:** *Ship a tested, documented RideEasy v1.0 that someone outside the team can install and run from the README.*

**Sprint backlog (8 points + bug fixes)**

| Story | Title | Points | Gantt |
|-------|-------|--------|-------|
| US-30 | End-to-end integration test suite | 5 | s430 |
| US-31 | Release v1.0 | 3 | s431, s432, s433 |
| — | Bugs labelled `priority:critical` / `priority:high` | — | s432 |

**Issues included:** EPIC-10 epic, US-30, US-31 and all open high-priority bugs, in milestone *Sprint 4*. **Feature freeze:** no new `type:feature` issues enter this sprint.

**Expected deliverables:** end-to-end test, coverage ≥ 80% in CI, final documentation, `v1.0.0` tag and GitHub Release.

**Dependencies:** all Critical and High stories closed.

**Definition of Done:** team DoD + README verified on a clean machine by someone who did not write it.

**Sprint review agenda (Fri 26 Feb, 60 min):** final product demo (20) · metrics: velocity per sprint, bugs found/fixed, test coverage (10) · what was not delivered and why (10) · stakeholder sign-off (10) · release (10).

**Retrospective questions (whole-project retro):** Which GitHub practices helped most? What would you do differently from Sprint 0? Which estimate was furthest off? What will you take into your next project?
