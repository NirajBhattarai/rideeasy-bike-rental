# Sprint Retrospective Example (Sprint 2)

> Sample for teaching. The real Sprint 1 retro notes are in [`project-management/meeting-notes/sprint-1-retrospective.md`](../project-management/meeting-notes/sprint-1-retrospective.md). This example shows a **different format** and how to follow up on the previous retro's actions.

| | |
|---|---|
| **Sprint** | Sprint 2: Search, availability and reservations (25 Jan – 5 Feb 2027, sample) |
| **Duration** | 45 minutes |
| **Format** | 4Ls: *Liked, Learned, Lacked, Longed for* |
| **Async input** | Team posted ideas in a *Sprint Retrospective* discussion the day before |

## 1. Review last retro's action items (5 min)

| # | Action (from Sprint 1) | Done? | Effect |
|---|------------------------|-------|--------|
| A-1 | Review PRs before starting new work each day | ✅ | Median PR wait dropped from 1.4 days to 0.6 days |
| A-2 | Project workflows auto-move cards to Done | ✅ | Board matched reality at every stand-up |
| A-3 | ~300-line PR guideline | 🟡 Partly | 2 PRs over 500 lines (reservation API + tests) |
| A-4 | CI job on real PostgreSQL | ✅ | Caught nothing yet, but gives confidence |

**Always start here.** A retro whose actions are never checked becomes a complaint session.

## 2. Data (5 min)

| Metric | Sprint 1 | Sprint 2 |
|--------|----------|----------|
| Committed points | 30 | 34 (31 + carried US-10) |
| Done points | 27 | 31 |
| Stories carried over | 1 | 1 (US-20 admin UI part, the API was done) |
| Bugs found in sprint | 3 | 4 |
| PRs merged | 19 | 23 |

## 3. 4Ls board (15 min)

| 👍 Liked | 💡 Learned |
|----------|-----------|
| Discussion D-04 settled double booking *before* coding started | Race conditions are real: the 10-parallel-requests test failed on the first implementation |
| The issue-to-PR flow felt natural by week 2 | pg-mem doesn't lock rows, so some things must be tested on real PostgreSQL |
| Swagger "Try it out" made frontend work independent | Writing tests from acceptance criteria first made review faster |

| 😕 Lacked | 🌟 Longed for |
|-----------|--------------|
| Time-zone confusion: two bugs from local vs. UTC times | A shared test-data helper for the frontend |
| The reservation PR was 600 lines and hard to review | Pairing on the hardest story |
| Product owner feedback on the search UI came late (sprint review) | A mid-sprint demo to the PO |

## 4. Root cause on the biggest issue (10 min): "5 Whys" on the 600-line PR

1. Why so big? It contained the API, concurrency handling, tests and the UI.
2. Why together? US-17 and US-18 were assigned to one person.
3. Why one person? Both stories touched the same function.
4. Why not split by layer? Nobody suggested splitting tasks across people at planning.
5. Why? We planned stories, not tasks, for that pair.

**Root cause:** task breakdown skipped for the riskiest stories.

## 5. Action items (5 min, max 3, each with an owner)

| # | Action | Owner | Check at |
|---|--------|-------|----------|
| B-1 | At sprint planning, break every 5-point story into tasks and spread them over ≥ 2 people | Scrum master | Sprint 3 planning |
| B-2 | Mid-sprint 15-minute demo to the product owner (day 5) | Product owner + Scrum master | Sprint 3, Fri 12 Feb |
| B-3 | Add a "times are UTC" note and the `localInputToIso` helper to `CONTRIBUTING.md` | Dev 2 | Sprint 3, day 2 |

## 6. Close (5 min)

One word each about the sprint: *"busy", "proud", "learning", "smoother", "racy"* (the last one about race conditions).

## Retrospective formats to rotate

| Format | Columns | Good for |
|--------|---------|----------|
| Start / Stop / Continue | 3 | Quick, first retros |
| 4Ls | Liked, Learned, Lacked, Longed for | Balanced reflection |
| Mad / Sad / Glad | 3 emotions | Team mood issues |
| Sailboat | Wind (helps), anchors (slows), rocks (risks), island (goal) | Visual, risk-focused |

## Rules that keep retros useful

- **Prime directive:** *everyone did the best job they could with what they knew at the time.*
- Discuss problems, not people.
- Max 3 action items, each with an owner and a check date.
- Check last retro's actions first.
- Rotate the facilitator.
