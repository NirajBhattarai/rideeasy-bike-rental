# Sprint 0 — Project Kickoff Meeting

> Sample meeting notes for teaching. Participants are roles, not real people.

| | |
|---|---|
| **Date (sample)** | Monday 4 January 2027, 10:00–11:30 |
| **Facilitator** | Scrum master |
| **Attendees** | Product owner (instructor), Scrum master, Tech lead, 3 developers |
| **Gantt item** | P-01 |
| **Milestone** | Sprint 0 – Kickoff & Planning |

## Agenda

1. Introductions and roles (10 min)
2. The business problem (product owner) (20 min)
3. Project goals, scope and timeline (20 min)
4. Ways of working: GitHub, Scrum events, Definition of Done (25 min)
5. Questions and next steps (15 min)

## Notes

### 1. Roles

| Role | Responsibility |
|------|---------------|
| Product owner | Owns the backlog order and accepts stories in the sprint review |
| Scrum master | Runs Scrum events, removes blockers, keeps the board honest; rotates each sprint |
| Tech lead | Architecture decisions, review standards, CI |
| Developers | Build, test and review; everyone does frontend *and* backend work over the project |

### 2. Business problem

The product owner described today's paper-diary process: 23 double bookings last season, bikes forgotten in repair, no revenue figures. Customers phone during opening hours only. **Biggest pain: double bookings** on weekend mornings.

### 3. Goals and scope

- Agreed on the five objectives in the [project charter](../project-charter.md).
- Out of scope for v1.0: real payments, notifications, multiple locations, mobile app.
- Timeline: 8 weeks, Sprint 0 (1 week) + three 2-week sprints + 1-week release sprint.

### 4. Ways of working

- **All work starts as an issue.** No issue, no branch.
- Branches: `type/<issue-number>-short-description`. No direct pushes to `main` (branch protection will enforce this).
- Conventional Commits for commit messages and PR titles.
- Every PR needs **one approval** and green CI; we **squash-merge**.
- Daily stand-up: 15 minutes, 09:30, async in the team chat on non-lecture days. Format: *Yesterday / Today / Blockers*.
- Board columns: Backlog → Ready → In Progress → In Review → Done.

### 5. Questions raised

- *Can customers book without an account?* → Open a discussion (became **D-01**).
- *Hourly or daily pricing?* → Product owner to bring last season's price list; discussion **D-05**.
- *Which auth approach?* → Tech lead to propose in **D-10** by Wednesday.

## Decisions

| # | Decision |
|---|----------|
| K-1 | Tech stack: React + Express + PostgreSQL + JWT (detailed in `docs/technical-decisions.md`) |
| K-2 | One GitHub Milestone per sprint |
| K-3 | Squash merge only; PR title must be a Conventional Commit |
| K-4 | Definition of Done as written in `docs/user-stories.md` |

## Action items

| Action | Owner | Due |
|--------|-------|-----|
| Draft functional and non-functional requirements (P-02) | Product owner + dev 1 | Wed 6 Jan |
| Create labels, milestones and project board (P-05) | Scrum master | Wed 6 Jan |
| Open discussions D-01, D-05, D-10 | Scrum master | Mon 4 Jan |
| Architecture proposal and diagram (P-04) | Tech lead | Fri 8 Jan |
| Write and estimate user stories (P-03) | Whole team (planning poker Thu) | Fri 8 Jan |
| Everyone: complete exercises 1–4 of the student learning guide | All | Fri 8 Jan |
