# Gantt Chart and Project Schedule

> **Sample schedule.** All dates are illustrative. The plan starts on Monday 4 January 2027 and runs for 8 weeks (weekdays only). When you run the course, change the start date and every date moves with it, because most tasks are defined with `after <task>` dependencies.

## GitHub Projects is not a Gantt chart

GitHub Projects has a **Roadmap** view. It draws each issue as a bar between its *Start Date* and *Target Date*. That looks like a Gantt chart, but it differs from a real one in important ways:

| Capability | Traditional Gantt chart | GitHub Projects Roadmap |
|---|---|---|
| Bars per task with start/end | Yes | Yes (from date or iteration fields) |
| Dependency arrows between tasks | Yes | **No.** You can record "blocked by" relationships on issues, but the roadmap does not draw them or move dates for you |
| Moving one task reschedules its successors | Yes | **No.** Each item's dates are edited by hand |
| Critical path highlighting | Yes | **No** |
| Milestones as diamonds | Yes | Milestone due dates can be shown as markers |
| Linked to real work (issues/PRs) | Usually not | **Yes**, which is its main strength |

So we use **both**:

1. This Mermaid chart is the **plan**: dependencies, parallel work, critical path.
2. The GitHub Projects Roadmap is the **live tracker**: real issues, real status, real assignees.

## The chart

GitHub renders Mermaid diagrams in Markdown automatically. `crit` marks tasks on the critical path (shown in red).

```mermaid
gantt
    title RideEasy - sample 8-week schedule (illustrative dates)
    dateFormat YYYY-MM-DD
    axisFormat %d %b
    excludes weekends

    section Sprint 0 - Planning (Week 1)
    P-01 Project kickoff                     :crit, p01, 2027-01-04, 1d
    P-02 Requirement analysis                :crit, p02, after p01, 2d
    P-03 User stories and backlog            :crit, p03, after p02, 2d
    P-04 Architecture design                 :p04, after p02, 2d
    P-05 GitHub setup (labels, board)        :p05, after p01, 2d
    M0 Planning complete                     :milestone, m0, after p03 p04 p05, 0d

    section Sprint 1 - Auth and bikes (Weeks 2-3)
    US-01 Repository and CI                  :s101, after m0, 2d
    US-02 Database schema and seed           :crit, s102, after m0, 3d
    US-03 US-04 Register and login API       :crit, s103, after s101 s102, 3d
    US-05 Role-based access                  :crit, s105, after s103, 1d
    US-04 US-06 Login and logout UI          :s106, after s103, 2d
    US-07 to US-11 Bike and category API     :crit, s107, after s105, 2d
    US-07 US-11 Admin bike UI                :crit, s108, after s107, 1d
    M1 Sprint 1 review                       :milestone, m1, after s106 s108, 0d

    section Sprint 2 - Search and reservations (Weeks 4-5)
    US-12 to US-14 Bike list and filter      :s212, after m1, 3d
    US-15 US-16 Availability search API      :crit, s215, after m1, 3d
    US-15 Search UI                          :s216, after s215 s212, 2d
    US-17 US-18 Reservation API              :crit, s217, after s215, 4d
    US-19 US-20 Cancel and admin list        :crit, s219, after s217, 2d
    US-17 US-19 Reservation UI               :s220, after s217, 2d
    Sprint 2 hardening and bug fixes         :crit, s2bf, after s219 s220 s216, 1d
    M2 Sprint 2 review                       :milestone, m2, after s2bf, 0d

    section Sprint 3 - Rentals, payments, admin (Weeks 6-7)
    US-21 to US-23 Rental start and return   :crit, s321, after m2, 4d
    US-26 US-27 Customer dashboard           :s326, after m2, 3d
    US-24 US-25 Simulated payment            :crit, s324, after s321, 3d
    US-28 US-29 Admin dashboard and reports  :s328, after s321, 4d
    Testing and bug fixing                   :crit, s3bf, after s324, 3d
    M3 Sprint 3 review                       :milestone, m3, after s3bf s328 s326, 0d

    section Sprint 4 - Release (Week 8)
    US-30 Integration testing                :crit, s430, after m3, 2d
    US-31 Documentation                      :s431, after m3, 3d
    Final review                             :crit, s432, after s430, 2d
    US-31 Release v1.0                       :crit, s433, after s432 s431, 1d
    M4 v1.0 released                         :milestone, m4, after s433, 0d
```

## Schedule table

Dates are inclusive working days. "Depends on" uses the IDs from the chart.

| ID | Work item | Maps to | Start | End | Days | Depends on |
|----|-----------|---------|-------|-----|------|-----------|
| p01 | Project kickoff | P-01 | Mon 04 Jan | Mon 04 Jan | 1 | — |
| p02 | Requirement analysis | P-02 | Tue 05 Jan | Wed 06 Jan | 2 | p01 |
| p03 | User stories and backlog | P-03 | Thu 07 Jan | Fri 08 Jan | 2 | p02 |
| p04 | Architecture design | P-04 | Thu 07 Jan | Fri 08 Jan | 2 | p02 |
| p05 | GitHub setup | P-05 | Tue 05 Jan | Wed 06 Jan | 2 | p01 |
| **m0** | **Planning complete** | Milestone *Sprint 0* | | Fri 08 Jan | 0 | p03, p04, p05 |
| s101 | Repository and CI | US-01 | Mon 11 Jan | Tue 12 Jan | 2 | m0 |
| s102 | Database schema and seed | US-02 | Mon 11 Jan | Wed 13 Jan | 3 | m0 |
| s103 | Register and login API | US-03, US-04 | Thu 14 Jan | Mon 18 Jan | 3 | s101, s102 |
| s105 | Role-based access | US-05 | Tue 19 Jan | Tue 19 Jan | 1 | s103 |
| s106 | Login and logout UI | US-04, US-06 | Tue 19 Jan | Wed 20 Jan | 2 | s103 |
| s107 | Bike and category API | US-07 – US-11 | Wed 20 Jan | Thu 21 Jan | 2 | s105 |
| s108 | Admin bike UI | US-07, US-09, US-11 | Fri 22 Jan | Fri 22 Jan | 1 | s107 |
| **m1** | **Sprint 1 review** | Milestone *Sprint 1* | | Fri 22 Jan | 0 | s106, s108 |
| s212 | Bike list and filter | US-12, US-13, US-14 | Mon 25 Jan | Wed 27 Jan | 3 | m1 |
| s215 | Availability search API | US-15, US-16 | Mon 25 Jan | Wed 27 Jan | 3 | m1 |
| s216 | Search UI | US-15 | Thu 28 Jan | Fri 29 Jan | 2 | s215, s212 |
| s217 | Reservation API with double-booking guard | US-17, US-18 | Thu 28 Jan | Tue 02 Feb | 4 | s215 |
| s219 | Cancel and admin list | US-19, US-20 | Wed 03 Feb | Thu 04 Feb | 2 | s217 |
| s220 | Reservation UI | US-17, US-19 | Wed 03 Feb | Thu 04 Feb | 2 | s217 |
| s2bf | Hardening and bug fixes | Sprint 2 bugs | Fri 05 Feb | Fri 05 Feb | 1 | s219, s220, s216 |
| **m2** | **Sprint 2 review** | Milestone *Sprint 2* | | Fri 05 Feb | 0 | s2bf |
| s321 | Rental start and return | US-21, US-22, US-23 | Mon 08 Feb | Thu 11 Feb | 4 | m2 |
| s326 | Customer dashboard | US-26, US-27 | Mon 08 Feb | Wed 10 Feb | 3 | m2 |
| s324 | Simulated payment | US-24, US-25 | Fri 12 Feb | Tue 16 Feb | 3 | s321 |
| s328 | Admin dashboard and reports | US-28, US-29 | Fri 12 Feb | Wed 17 Feb | 4 | s321 |
| s3bf | Testing and bug fixing | Sprint 3 bugs | Wed 17 Feb | Fri 19 Feb | 3 | s324 |
| **m3** | **Sprint 3 review** | Milestone *Sprint 3* | | Fri 19 Feb | 0 | s3bf, s328, s326 |
| s430 | Integration testing | US-30 | Mon 22 Feb | Tue 23 Feb | 2 | m3 |
| s431 | Documentation | US-31 | Mon 22 Feb | Wed 24 Feb | 3 | m3 |
| s432 | Final review | US-31 | Wed 24 Feb | Thu 25 Feb | 2 | s430 |
| s433 | Release v1.0 | US-31 | Fri 26 Feb | Fri 26 Feb | 1 | s432, s431 |
| **m4** | **v1.0 released** | Milestone *Sprint 4* | | Fri 26 Feb | 0 | s433 |

## Parallel work

Parallel bars show where different people can work at the same time without blocking each other:

- **Week 1:** GitHub setup (p05) runs alongside requirement analysis (p02); architecture (p04) runs alongside story writing (p03).
- **Week 2:** Repository/CI (s101) and database schema (s102) are independent.
- **Week 3:** The login UI (s106) is built while the backend team moves on to roles and bike APIs.
- **Week 4:** The bike list (s212) and the availability API (s215) are built side by side.
- **Week 5:** Reservation UI (s220) is built in parallel with cancellation (s219).
- **Weeks 6–7:** Customer dashboard (s326) starts immediately; admin dashboard (s328) runs alongside payments (s324).
- **Week 8:** Documentation (s431) runs alongside integration testing (s430).

## Critical path

The **critical path** is the longest chain of dependent tasks. Any delay on it delays the release, while tasks off the path have **slack** (they can slip a little without moving the end date).

```
p01 → p02 → p03 → M0 → s102 → s103 → s105 → s107 → s108 → M1
    → s215 → s217 → s219 → s2bf → M2 → s321 → s324 → s3bf → M3
    → s430 → s432 → s433 → M4
```

Why these tasks:

1. **Schema (s102)** takes 3 days, longer than repo setup, so it decides when auth can start.
2. **Auth → roles → bike API → admin UI**: every admin feature needs roles, and bikes must exist before anyone can search for them.
3. **Availability (s215) → reservations (s217)**: the reservation endpoint reuses the overlap rule. It is the riskiest piece of the project (double booking, risk R-03), so it gets 4 days.
4. **Rentals (s321) → payments (s324)**: the final amount, including any late fee, is only known after the bike is returned.
5. **Integration testing → final review → release**: you cannot sign off on what you have not tested.

Examples of slack: the customer dashboard (s326) ends on Wed 10 Feb but nothing needs it until the Sprint 3 review on Fri 19 Feb, so it has about 7 working days of slack. Documentation (s431) has 1 day of slack.

**What the team does with this:** critical-path issues get `priority:critical` or `priority:high`, are picked up first each morning, and any blocker on them is raised at the daily stand-up the same day.

## Connecting the Gantt chart to GitHub

The chart is a picture; GitHub holds the real work. Link the two like this:

1. **Every bar maps to issues.** The "Maps to" column names the user stories. Each story is a GitHub issue, so each bar corresponds to one or more issues.
2. **Every milestone diamond maps to a GitHub Milestone.** `M1` = Milestone "Sprint 1 – Authentication & Bike Management" with due date 2027-01-22 (see [`milestones.md`](milestones.md)). Assign each issue to the milestone of its sprint.
3. **Copy the dates into the project fields.** In the GitHub Project, set each issue's *Start Date* and *Target Date* fields to the bar's start and end. The Roadmap view then shows the same bars, driven by real issues.
4. **Record dependencies on the issues.** In the issue body write `Blocked by #<n>`, or use GitHub's issue relationships ("Mark as blocked by") where available. Add `status:blocked` while the blocker is open.
5. **Use the Gantt ID in the issue title or body**, e.g. `Gantt: s215`, so anyone can find the bar for an issue.
6. **Re-plan at each sprint review.** If a critical task slipped, update this file in a PR (`docs(pm): re-plan sprint 3 after review`). Git history then shows how the plan changed, and that is a useful teaching record in its own right.
