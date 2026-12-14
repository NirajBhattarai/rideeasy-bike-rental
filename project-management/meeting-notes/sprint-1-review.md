# Sprint 1 — Review Meeting

> Sample meeting notes for teaching.

| | |
|---|---|
| **Date (sample)** | Friday 22 January 2027, 14:00–14:45 |
| **Facilitator** | Scrum master |
| **Attendees** | Product owner, sponsor (shop owner), Scrum master, Tech lead, 3 developers |
| **Milestone** | Sprint 1 – Authentication & Bike Management |

## Sprint goal

> A customer can register and log in, and an admin can add, edit, retire and put bikes into maintenance through the API and a simple admin page.

**Result: goal met, with one story carried over.** US-10 (categories) was not finished: the API was done, but its PR was still in review on Friday morning.

## Demo (run from `main`, not a local branch)

| # | Demo step | Story | Accepted? |
|---|-----------|-------|-----------|
| 1 | CI run on a PR shows lint + tests + build checks | US-01 | ✅ |
| 2 | `docker compose up -d` starts the database with seed data | US-02 | ✅ |
| 3 | Register "Asha", see the logged-in header | US-03 | ✅ |
| 4 | Log out, log in again; wrong password shows a generic error | US-04, US-06 | ✅ |
| 5 | Customer calls `POST /api/bikes` in Swagger → 403 | US-05 | ✅ |
| 6 | Admin adds "E-Glide 900", edits its hourly rate | US-07, US-08 | ✅ |
| 7 | Admin sends Ridge Runner to maintenance and back | US-11 | ✅ |
| 8 | Admin retires a bike; it disappears from the list | US-09 | ✅ |
| 9 | Admin creates a "Cargo" category | US-10 | ❌ Not merged yet. Carried to Sprint 2 |

## Metrics

| Metric | Value |
|--------|-------|
| Committed | 30 points / 11 stories |
| Done | **27 points / 10 stories** |
| Carried over | US-10 (3 points) |
| Bugs opened during sprint | 3 (2 closed, 1 open: login form keeps the password after an error, `priority:low`) |
| PRs merged | 19 |
| Average time from PR opened to merged | 1.4 days |

**Velocity: 27.** We will plan Sprint 2 at ~31 new points plus the carried-over US-10, because US-10 only needs a final review.

## Stakeholder feedback

1. **Sponsor:** "Can the admin page show the bike's category name instead of an ID?" → Already the case in the API; the admin table shows the name. No action.
2. **Product owner:** wants the search page to show the *total price* for the chosen dates, not only hourly/daily rates. → Already part of US-15 acceptance criterion 5. Confirmed.
3. **Sponsor:** "What about bikes reserved by phone?" → New idea. Created a Discussion in *Ideas*; not added to v1.0 scope yet (see R-04 scope creep).

## Backlog changes

- US-10 moved to milestone *Sprint 2*, kept status **In Review**.
- New bug: *[BUG] Login form keeps the password after a failed login*, `priority:low`, `area:frontend`, milestone *Sprint 2*.
- No changes to Sprint 2 story order.

## Next

Sprint 1 retrospective immediately after this meeting; Sprint 2 planning Monday 25 January 09:30.
