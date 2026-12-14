# Sprint 1 — Retrospective

> Sample meeting notes for teaching. A retrospective is about **how we worked**, not what we built. It is a safe space: we discuss problems, not people.

| | |
|---|---|
| **Date (sample)** | Friday 22 January 2027, 15:00–15:45 |
| **Facilitator** | Scrum master |
| **Attendees** | Scrum master, Tech lead, 3 developers (product owner not present by team choice) |
| **Format** | Start / Stop / Continue, then dot-voting |

## 1. Check-in (5 min)

Each person rated the sprint from 1 to 5: **3, 4, 4, 3, 4 → average 3.6**.

## 2. What went well? (Continue)

- CI from day two caught 4 broken PRs before merge.
- The validation helper (T-03.1) was reused by every endpoint. Writing it first paid off.
- Swagger made it easy for the frontend developer to try the API without waiting for the UI.
- Small PRs were reviewed fast (median under one day).

## 3. What did not go well? (Stop / improve)

- **The schema PR was large (600+ lines with seed) and sat in review for 2 days**, blocking auth work on the critical path.
- **US-10's PR waited for review on the last day.** Reviews were left until Friday.
- Two people edited `src/app.js` at the same time and had a merge conflict; it took an hour to resolve.
- The board was out of date mid-sprint: cards still in *In Progress* after their PRs were merged.
- Tests passed locally against pg-mem but one SQL query (a correlated subquery) failed on pg-mem while working on PostgreSQL. Confusing until we understood why.

## 4. Ideas (Start)

- Review PRs **before** starting new work each morning.
- Turn on the GitHub Project workflow "Pull request merged → Done" so cards move automatically.
- Split anything over ~300 lines, e.g. schema in one PR and seed data in another.
- Register routes in `app.js` early with placeholder routers to avoid conflicts there.

## 5. Dot voting (each person had 3 votes)

| Idea | Votes |
|------|-------|
| Review first, code second, every morning | 5 |
| Auto-move cards with project workflows | 4 |
| PR size limit ~300 lines | 4 |
| Placeholder routes in `app.js` | 2 |

## 6. Action items

| # | Action | Owner | By |
|---|--------|-------|----|
| A-1 | Everyone reviews open PRs before starting new work each day | Whole team | Sprint 2, from day 1 |
| A-2 | Enable "Item closed → Done" and "Pull request merged → Done" workflows in the project | Scrum master | Mon 25 Jan |
| A-3 | Add "PR is under ~300 changed lines or explains why not" to the PR checklist discussion | Tech lead | Mon 25 Jan |
| A-4 | Add CI job that runs the SQL on real PostgreSQL (risk R-07) | Tech lead | Wed 27 Jan |

## 7. Follow-up from previous retro

None (first sprint). Next retro starts by checking A-1 – A-4.
