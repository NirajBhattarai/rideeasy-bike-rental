# Task Dependencies

A **dependency** means one piece of work cannot start (or cannot finish) until another one is done. Knowing dependencies tells you:

- what to build **first** (things many others depend on),
- what can be built **in parallel** (no dependency between them),
- which delays will **move the release date** (the critical path, see [`gantt-chart.md`](gantt-chart.md#critical-path)).

## Story dependency graph

Arrows point from a prerequisite to the work that needs it.

```mermaid
flowchart TD
    US01[US-01 Repo & CI] --> US02[US-02 Schema & seed]
    US02 --> US03[US-03 Register]
    US03 --> US04[US-04 Login]
    US04 --> US05[US-05 Roles]
    US04 --> US06[US-06 Logout]
    US05 --> US10[US-10 Categories]
    US05 --> US07[US-07 Add bike]
    US10 --> US07
    US07 --> US08[US-08 Edit bike]
    US07 --> US09[US-09 Retire bike]
    US08 --> US11[US-11 Maintenance]
    US07 --> US12[US-12 Browse bikes]
    US12 --> US13[US-13 Bike details]
    US10 --> US14[US-14 Category filter]
    US12 --> US14
    US12 --> US15[US-15 Available bikes]
    US15 --> US16[US-16 Bike availability]
    US04 --> US17[US-17 Reserve]
    US15 --> US17
    US17 --> US18[US-18 No double booking]
    US17 --> US19[US-19 Cancel]
    US17 --> US20[US-20 Admin reservations]
    US20 --> US21[US-21 Start rental]
    US21 --> US22[US-22 Complete rental]
    US21 --> US23[US-23 Active rentals]
    US22 --> US24[US-24 Payment]
    US24 --> US25[US-25 Receipt]
    US17 --> US26[US-26 History]
    US22 --> US27[US-27 Feedback]
    US05 --> US28[US-28 Customers]
    US24 --> US29[US-29 Reports]
    US24 --> US30[US-30 E2E tests]
    US30 --> US31[US-31 Release]

    classDef crit fill:#fde2e1,stroke:#b42318;
    class US02,US03,US04,US05,US07,US15,US17,US18,US21,US22,US24,US30,US31 crit;
```

Red boxes are on the critical path.

## Dependency table

| Work item | Depends on | Type | Why |
|-----------|-----------|------|-----|
| US-02 Schema | US-01 | Finish → start | The schema lives in the repository and is checked by CI |
| US-03 Register | US-02 | Finish → start | Needs the `users` table |
| US-04 Login | US-03 | Finish → start | Needs registered users and password hashing |
| US-05 Roles | US-04 | Finish → start | Roles are read from the JWT issued at login |
| US-07 Add bike | US-05, US-10 | Finish → start | Admin-only; a bike needs an existing category |
| US-11 Maintenance | US-08 | Finish → start | Reuses the `PATCH /api/bikes/:id` endpoint |
| US-12 Browse | US-07 | Finish → start | Bikes must exist (seed data allows earlier start) |
| US-15 Available bikes | US-12, US-02 | Finish → start | Builds on the list query and the `reservations` table |
| US-17 Reserve | US-04, US-15 | Finish → start | Needs the logged-in user and the overlap rule |
| US-18 No double booking | US-17 | Start → start | Built together with US-17 in the same PR series |
| US-19 Cancel | US-17 | Finish → start | Needs reservations to cancel |
| US-21 Start rental | US-17, US-20 | Finish → start | Admin starts a reservation from the admin list |
| US-22 Complete rental | US-21 | Finish → start | Only an active rental can be completed |
| US-24 Payment | US-22 | Finish → start | Final amount including late fee is known only at return |
| US-29 Reports | US-22, US-24 | Finish → start | Revenue comes from payments |
| US-30 E2E tests | US-17, US-22, US-24 | Finish → start | Tests the whole flow |
| US-31 Release | all Critical/High | Finish → start | Release only when the scope is done |

**Decision dependencies.** Some stories cannot start until a discussion is decided:

| Story | Needs decision |
|-------|---------------|
| US-15, US-16 | D-02 (immediate availability), D-09 (unavailable bikes) |
| US-17 | D-01 (registration required), D-05 (pricing) |
| US-18 | D-04 (double-booking strategy) |
| US-19 | D-03 (cancellation releases bike) |
| US-11 | D-08 (maintenance blocking) |
| US-22 | D-06 (late returns) |
| US-24 | D-07 (simulated payment) |
| US-04, US-06 | D-10 (authentication strategy) |

## Task-level dependencies inside a story

Inside a story the usual order is **DB → BE → TEST → FE → DOC**, but tests can be written first (test-driven development). Example for US-15:

```mermaid
flowchart LR
    T151[T-15.1 overlaps + validateWindow] --> T153[T-15.3 GET /api/bikes/available]
    T152[T-15.2 calculatePrice] --> T153
    T153 --> T154[T-15.4 Integration tests]
    T153 --> T155[T-15.5 Search UI]
    T153 --> T156[T-15.6 Swagger + docs]
```

T-15.1 and T-15.2 can be done in parallel by two people. T-15.5 (frontend) can start as soon as the API **contract** (request/response shape) is agreed, even before T-15.3 is merged, by using a hard-coded sample response.

## Recording dependencies in GitHub

1. In the dependent issue's body add a line: `Blocked by #<issue number>`. Where your repository supports issue relationships, also use **Relationships → Mark as blocked by** in the issue sidebar, which shows a "Blocked" badge.
2. Add the label `status:blocked` while the blocker is open; remove it when the blocker closes.
3. For epics, use a task list (`- [ ] #<n>`) or GitHub **sub-issues** so the epic shows progress of its stories.
4. Mention blockers in the daily stand-up. A blocked critical-path item is the most urgent thing in the sprint.
