# Sprint 1 — Planning Meeting

> Sample meeting notes for teaching.

| | |
|---|---|
| **Date (sample)** | Monday 11 January 2027, 09:30–11:30 |
| **Facilitator** | Scrum master |
| **Attendees** | Product owner, Scrum master, Tech lead, 3 developers |
| **Sprint** | Sprint 1 — 11 Jan to 22 Jan 2027 |
| **Milestone** | Sprint 1 – Authentication & Bike Management (due 2027-01-22) |

## Part 1 — What will we deliver? (product owner leads)

**Proposed sprint goal:**
> A customer can register and log in, and an admin can add, edit, retire and put bikes into maintenance through the API and a simple admin page.

**Capacity:** 5 people × 10 h/week × 2 weeks = 100 h. One developer has an exam on 19 Jan (−6 h). **Capacity ≈ 94 h.**

**Velocity:** no history yet (first sprint). Team agreed to take ~30 points and re-check after this sprint.

**Stories pulled from the top of the backlog:**

| Story | Points | Ready? | Note |
|-------|--------|--------|------|
| US-01 Repository skeleton and CI | 3 | Yes | |
| US-02 Database schema and seed | 5 | Yes | On critical path, start first |
| US-03 Registration | 3 | Yes | |
| US-04 Login | 3 | Yes | Needs D-10 (decided Fri: JWT) |
| US-05 Roles | 3 | Yes | |
| US-06 Logout | 1 | Yes | |
| US-07 Add bike | 3 | Yes | |
| US-08 Edit bike | 2 | Yes | |
| US-09 Retire bike | 2 | Yes | Soft delete agreed (see ADR-006) |
| US-10 Categories | 3 | Yes | |
| US-11 Maintenance | 2 | Yes | Needs D-08 (decided: status field) |
| **Total** | **30** | | |

The product owner asked to also include US-12 (Browse bikes). The team declined: it would take the sprint to 33 points with no velocity data. **US-12 stays at the top of the Sprint 2 backlog.**

## Part 2 — How will we do it? (team leads)

Stories were broken into tasks (see [`product-backlog.md`](../product-backlog.md)) and the first tasks were picked:

| Developer role | First task(s) |
|----------------|---------------|
| Tech lead | T-01.1, T-01.2, T-01.4 (repo + CI), then review everything |
| Dev 1 | T-02.1, T-02.2 (schema + seed) — critical path |
| Dev 2 | T-01.3 (frontend scaffold), then T-04.4 login UI |
| Dev 3 | T-03.1 validation helper, then T-03.2 register |
| Scrum master | T-02.3 docker-compose, T-01.5 CONTRIBUTING.md |

**Agreed working rules for this sprint:**

1. PRs under ~300 changed lines; review within one working day.
2. Move your card yourself: *In Progress* when you create the branch, *In Review* when you open the PR.
3. Anyone blocked for more than two hours says so in chat. Don't wait for the stand-up.

## Risks discussed

- R-01 (Git inexperience): two developers have never resolved a merge conflict. Tech lead runs a 30-minute session on Tuesday using [`examples/merge-conflict-example.md`](../../examples/merge-conflict-example.md).
- R-02 (estimates): first sprint; we expect to be wrong and will learn.

## Outcome

- Sprint goal agreed.
- 11 stories (30 points) assigned to milestone *Sprint 1* and moved from **Backlog** to **Ready** on the board.
- Sprint 1 field set on all 11 items in the GitHub Project.
