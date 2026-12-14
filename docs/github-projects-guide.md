# GitHub Projects Guide: the RideEasy Board

**GitHub Projects** is a planning tool that pulls issues and pull requests from one or more repositories into a board, table or roadmap, with your own custom fields. It **does not exist until you create it**: nothing in this repository creates it automatically.

> GitHub's UI changes from time to time. If a button has moved, the concepts below still apply. Check GitHub Docs, "Planning and tracking with Projects".

## Recommended configuration (summary)

| Setting | Value |
|---------|-------|
| Project name | `RideEasy Board` |
| Owner | The user or organisation that owns the repository |
| Visibility | Public (so students and visitors can see it) |
| Linked repository | `rideeasy-bike-rental` |

### Fields

| Field | Type | Options / values |
|-------|------|------------------|
| **Status** | Single select (built in) | `Backlog`, `Ready`, `In Progress`, `In Review`, `Done` |
| **Priority** | Single select | `Critical`, `High`, `Medium`, `Low` |
| **Story Points** | Number | Use only 1, 2, 3, 5, 8, 13 (team convention; GitHub doesn't restrict numbers) |
| **Sprint** | Single select | `Sprint 0`, `Sprint 1`, `Sprint 2`, `Sprint 3`, `Sprint 4` |
| **Epic** | Single select | `EPIC-01 Setup` … `EPIC-10 Testing & Deployment` |
| **Start Date** | Date | From [`gantt-chart.md`](../project-management/gantt-chart.md) |
| **Target Date** | Date | From the Gantt chart |

**Why Number for Story Points?** Board columns and table groups show the **sum** of number fields, so you see points per column or per sprint. A single-select would restrict values but can't be summed.

**Why single-select for Sprint instead of an Iteration field?** The **Iteration** field is GitHub's sprint-like field (start date + duration, "current iteration" filter, breaks between iterations). It's the better choice when all sprints have the same length. Our plan mixes 1-week and 2-week sprints, so a single-select is simpler to keep exactly in line with the milestones. If your course uses equal-length sprints, use an Iteration field called *Sprint* with a 2-week duration instead.

**Epic: field or sub-issues?** We keep an *Epic* single-select so you can group and filter by epic in any view. Additionally linking stories as **sub-issues** of the epic issue gives a progress bar on the epic. Both are fine; use both if you like.

### Sample values

| Issue (example title) | Status | Priority | Points | Sprint | Epic | Start | Target |
|---|---|---|---|---|---|---|---|
| [STORY] US-02 Database schema and seed | Done | Critical | 5 | Sprint 1 | EPIC-01 Setup | 2027-01-11 | 2027-01-13 |
| [STORY] US-10 Admin manages categories | In Review | Medium | 3 | Sprint 2 | EPIC-03 Bike Management | 2027-01-20 | 2027-01-26 |
| [STORY] US-15 List bikes available for a time window | In Progress | Critical | 5 | Sprint 2 | EPIC-04 Search & Availability | 2027-01-25 | 2027-01-27 |
| [STORY] US-17 Reserve a bike | Ready | Critical | 5 | Sprint 2 | EPIC-05 Reservations | 2027-01-28 | 2027-02-02 |
| [BUG] Login form keeps the password | Ready | Low | 1 | Sprint 2 | EPIC-02 Authentication | 2027-02-01 | 2027-02-01 |
| [STORY] US-24 Simulated payment | Backlog | High | 5 | Sprint 3 | EPIC-07 Payments | 2027-02-12 | 2027-02-16 |

## What each status means

| Status | Meaning | Who moves it here |
|--------|---------|-------------------|
| **Backlog** | Known, not yet refined or not planned for this sprint | Auto when added |
| **Ready** | Refined: acceptance criteria, estimate, no open questions. In the current sprint | Product owner / team at planning |
| **In Progress** | Someone is assigned and has a branch | Assignee |
| **In Review** | PR open and waiting for review | Assignee (or automation when PR is linked) |
| **Done** | PR merged and issue closed | Automation |

**WIP limit (team agreement):** max **2** items per person in *In Progress*. Finish before starting.

---

## Step-by-step setup

### 1. Create the project
1. Your profile picture (or the organisation) → **Projects** → **New project**.
2. Choose the **Board** template (or start from *Table*; you can add views later).
3. Name it `RideEasy Board`. Click **Create**.
4. Project **Settings** (⋯ menu, top right) → set **Visibility: Public**, add a short description and README.

CLI alternative: `gh project create --owner OWNER --title "RideEasy Board"` (needs `gh auth refresh -s project`).

### 2. Connect the repository
- Project ⋯ → **Settings** → **Manage access** is for people. To link the repo: in the repository go to **Projects** tab → **Link a project** → choose *RideEasy Board*.
- Linking makes the project appear on the repo's Projects tab and is the default repo for new items.

### 3. Configure the fields
1. In any view, click the **+** at the end of the field headers (table view) → **New field**.
2. Create *Priority* (single select), *Story Points* (number), *Sprint* (single select), *Epic* (single select), *Start Date* (date), *Target Date* (date) with the values in the table above.
3. Edit the built-in **Status** field: rename/add options to `Backlog`, `Ready`, `In Progress`, `In Review`, `Done` in that order.

### 4. Add issues
- **One by one:** in the project press the **+ Add item** row, type `#`, choose the repo and issue.
- **In bulk:** paste issue URLs into *Add item*, or in the repo's Issues list select issues → **Projects** → choose the project.
- **Automatically (recommended):** Project ⋯ → **Workflows** → **Auto-add to project** → filter `is:issue,pr is:open` for repository `rideeasy-bike-rental` → **Save and turn on**. (On free accounts the number of auto-add workflows is limited; one is enough here.)
- CLI: `gh project item-add <number> --owner OWNER --url <issue-url>`

### 5. Turn on built-in workflows
Project ⋯ → **Workflows**:

| Workflow | Set to | Effect |
|----------|--------|--------|
| Item added to project | Status = **Backlog** | New items land in Backlog |
| Item closed | Status = **Done** | Closing an issue moves its card |
| Pull request merged | Status = **Done** | Merged PRs move too |
| Item reopened | Status = **In Progress** | Reopened work is visible |
| Auto-archive items | Done for 14+ days | Keeps the board clean |

There's no built-in "PR opened → In Review" for the *issue* card, so the assignee moves it.

### 6. Create views
Each view is a tab with its own layout, filter, grouping and sorting. Create these:

| View name | Layout | Configuration | Used for |
|-----------|--------|---------------|----------|
| **Sprint board** | Board | Column field: **Status**. Filter: `sprint:"Sprint 2" -label:type:epic`. Show fields: Assignees, Priority, Story Points | Daily stand-up |
| **Backlog** | Table | Filter: `status:Backlog,Ready`. Sort: Priority ↑, then Story Points. Group by: **Epic** | Refinement and sprint planning |
| **All work by sprint** | Table | Group by: **Sprint**. Fields: Title, Status, Priority, Story Points, Epic, Assignees | Sprint totals (sum of Story Points per group) |
| **Roadmap** | Roadmap | Dates: **Start Date** → **Target Date**. Group by: **Sprint** or **Epic**. Markers: Milestones. Zoom: Month | Timeline overview, Gantt-like |
| **My work** | Table | Filter: `assignee:@me -status:Done` | Each student's to-do |
| **Blocked** | Table | Filter: `label:status:blocked` | Stand-up blockers |

How: click **+ New view** next to existing tabs → choose layout → open the view menu (▾ next to the view name) to set *Group by*, *Sort by*, *Fields*, and type the filter in the filter bar → **Save changes**.

### 7. Filter by sprint
Type in the filter bar:
```
sprint:"Sprint 2"
```
Combine filters: `sprint:"Sprint 2" priority:Critical,High -status:Done`. (If you used an Iteration field: `sprint:@current`.)

### 8. Group work by status
In a **Board** view, columns *are* the Status values. In a **Table** view: view menu → **Group by → Status**. Each group header shows the item count and the **sum of Story Points**.

### 9. Track progress
- **Sprint progress:** in *All work by sprint*, compare the Story Points sum of Done items against the sprint total.
- **Milestone progress:** repository → Issues → Milestones shows % of closed issues per sprint.
- **Insights:** project ⋯ → **Insights** → create a chart, e.g. *Status over time* (a burn-up style chart), filtered to `sprint:"Sprint 2"`. Use Story Points as the Y-axis sum to approximate a burndown.
- **Epic progress:** if stories are sub-issues of an epic, the epic shows a completed/total bar.

### 10. Add the project link to the README
Copy the project URL (e.g. `https://github.com/users/OWNER/projects/1`) into the "Project board" line of the root README.

---

## GitHub Projects vs. a Gantt chart

The **Roadmap** view draws bars from *Start Date* to *Target Date*. It is useful, but it is **not a traditional Gantt chart**: it has no dependency arrows, no automatic rescheduling when a predecessor slips, and no critical-path calculation. We therefore keep the dependency-aware plan as a **Mermaid Gantt chart** in [`project-management/gantt-chart.md`](../project-management/gantt-chart.md) and use the Roadmap to track real issues against that plan. The Gantt page explains how to keep the two in sync.
