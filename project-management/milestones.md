# Milestones

> Dates are **illustrative**, matching [`gantt-chart.md`](gantt-chart.md). Adjust them to your course calendar.

A **GitHub Milestone** groups issues and pull requests under a title and an optional due date, and shows a progress bar (`closed / total`). We create **one milestone per sprint**. A milestone is *not* a sprint by itself; read [Milestone vs. sprint](sprint-planning.md#milestone-vs-sprint-they-are-not-the-same-thing).

## Milestones to create

| Title (copy exactly) | Due date | Description (copy into GitHub) | Gantt diamond | Exit criteria |
|---|---|---|---|---|
| `Sprint 0 – Kickoff & Planning` | 2027-01-08 | Requirements, user stories, architecture, GitHub setup. | M0 | Backlog estimated; Sprint 1 stories in **Ready** |
| `Sprint 1 – Authentication & Bike Management` | 2027-01-22 | EPIC-01, EPIC-02, EPIC-03: CI, schema, register/login, roles, admin bike management. | M1 | US-01 – US-11 closed; demo from `main` |
| `Sprint 2 – Search, Availability & Reservations` | 2027-02-05 | EPIC-04, EPIC-05: browse, availability search, reserve, cancel, no double booking. | M2 | US-12 – US-20 closed; concurrency test green |
| `Sprint 3 – Rentals, Payments & Admin` | 2027-02-19 | EPIC-06 – EPIC-09: rental lifecycle, simulated payments, dashboards, reports. | M3 | US-21 – US-29 closed; feature freeze |
| `Sprint 4 – Testing & v1.0 Release` | 2027-02-26 | EPIC-10: end-to-end tests, documentation, v1.0.0 release. | M4 | US-30, US-31 closed; `v1.0.0` released |

## Creating milestones

### In the browser

1. Open the repository → **Issues** → **Milestones** → **New milestone**.
2. Enter the title, due date and description from the table above.
3. Click **Create milestone**. Repeat for all five.

### With GitHub CLI

The script [`scripts/setup-github.sh`](../scripts/setup-github.sh) creates all five milestones (and all labels). It calls the REST API through `gh api`:

```bash
gh api repos/OWNER/rideeasy-bike-rental/milestones \
  -f title="Sprint 1 – Authentication & Bike Management" \
  -f due_on="2027-01-22T23:59:59Z" \
  -f description="EPIC-01, EPIC-02, EPIC-03: CI, schema, register/login, roles, admin bike management."
```

## Using milestones day to day

- **Assign** every issue to exactly one milestone: issue sidebar → *Milestone*. Issue forms cannot set this for you.
- **Check progress** on the Milestones page. The bar counts **closed issues and PRs**, not story points, so one 13-point story counts the same as a 1-point task. Use the project board's Story Points sum for a points view.
- **At sprint end**, open the milestone, filter `is:open`, and for each remaining issue either close it or move it to the next milestone with a comment such as *"Moved to Sprint 3: blocked by payment decision D-07."* Then **close** the milestone.
- **Never** delete a milestone that has history. Close it instead.
