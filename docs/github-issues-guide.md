# GitHub Issues Guide

Issues are where all work is tracked. In RideEasy **every** epic, user story, task and bug is a GitHub issue.

> **Important:** the files in `.github/ISSUE_TEMPLATE/` are *forms*. They do **not** create any issues by themselves. The 10 epics and 31 stories in `docs/` exist only as Markdown until someone creates them on GitHub, either by hand in the browser or with the GitHub CLI (`gh`), as shown below.

## How issue numbers work

- GitHub gives each new issue the **next number in the repository**, starting at `#1`.
- **Issues and pull requests share the same sequence.** If you create issue #5 and then open a PR, the PR becomes #6.
- Numbers are never reused, even if an issue is deleted (repository admins can delete issues; the number stays used).
- You **cannot choose** the number. That's why our documents use our own planning IDs (`US-15`) and examples use placeholders like `#123`. When you create `US-15` it might become `#37`, and that's fine. Put the planning ID in the title: `[STORY] US-15 List bikes available for a time window`.
- Write `#37` in any issue, PR or commit message on GitHub and it becomes a link.

## 1. Create an issue

### In the browser

1. Go to **Issues → New issue**.
2. Choose a template: **Epic**, **User story**, **Development task**, **Bug report** or **Feature request**.
3. Fill in the form. Required fields have a red asterisk.
4. Click **Create**.

### With GitHub CLI

```bash
gh auth login   # once
gh issue create \
  --title "[STORY] US-15 List bikes available for a time window" \
  --label "type:feature,priority:critical,area:backend,area:frontend" \
  --milestone "Sprint 2 – Search, Availability & Reservations" \
  --body-file - <<'EOF'
**Epic:** EPIC-04 Bike Search and Availability
**Story points:** 5

As a customer,
I want to see which bikes are free for my pick-up and return time,
So that I can select a bike for my rental.

## Acceptance criteria
- [ ] Given bike 1 is reserved 10:00–12:00, when I search 11:00–13:00, then bike 1 is not listed.
- [ ] Given the same booking, when I search 12:00–14:00, then bike 1 is listed.
- [ ] Bikes in maintenance or retired are never listed.
- [ ] Each bike includes estimatedPrice.
- [ ] Invalid windows return 400 with a clear message.

## Tasks
- [ ] T-15.1 overlaps() + validateWindow()
- [ ] T-15.2 calculatePrice()
- [ ] T-15.3 GET /api/bikes/available
- [ ] T-15.4 Integration tests
- [ ] T-15.5 Search UI
- [ ] T-15.6 Swagger + docs

Blocked by #<US-12 issue number>
EOF
```

`gh issue create` prints the URL with the **real** number GitHub assigned.

## 2. Assign an issue

- **Browser:** sidebar → **Assignees** → pick a person (or *assign yourself*).
- **CLI:** `gh issue edit 37 --add-assignee @me`
- Rules: one main assignee per issue; assign yourself **only when you start** (move the card to *In Progress* at the same time). Don't hoard issues.

## 3. Add labels

- **Browser:** sidebar → **Labels**.
- **CLI:** `gh issue edit 37 --add-label "priority:high,area:backend"`
- Every issue should have **one `type:`**, **one `priority:`** and **at least one `area:`** label. Templates add the `type:` label automatically; you add the rest. See [`github-labels.md`](github-labels.md).

## 4. Add a milestone

- **Browser:** sidebar → **Milestone** → choose the sprint.
- **CLI:** `gh issue edit 37 --milestone "Sprint 2 – Search, Availability & Reservations"`
- Issue forms **cannot** set the milestone. The "Target sprint" dropdown in our forms is only information for whoever triages the issue.

## 5. Link issues

| Relationship | How |
|--------------|-----|
| Epic contains stories | In the epic: `- [ ] #37` task list, or **Create sub-issue / Add existing issue** under the epic (sub-issues) |
| Story is blocked by another | `Blocked by #36` in the body; where available use sidebar **Relationships → Mark as blocked by**; add `status:blocked` |
| Mention / related | Just write `#36` or `See also #36` |
| Bug found in a story | In the bug: `Found while testing #37` |
| Duplicate | Comment `Duplicate of #36` and close; GitHub marks it as a duplicate |

## 6. Track the issue in GitHub Projects

1. Sidebar → **Projects** → choose *RideEasy Board* (or set up **auto-add**, see [`github-projects-guide.md`](github-projects-guide.md)).
2. In the project, set *Status*, *Priority*, *Story Points*, *Sprint*, *Epic*, *Start Date*, *Target Date*.
3. Move the card as work progresses: **Backlog → Ready → In Progress → In Review → Done**.

CLI: `gh project item-add <project-number> --owner OWNER --url https://github.com/OWNER/rideeasy-bike-rental/issues/37`

## 7. Close an issue automatically through a PR

Put a closing keyword in the PR description:

```markdown
Closes #37
```

When the PR is **merged into `main`** (the default branch), GitHub closes issue #37, links the PR in the issue's *Development* section, and, with the project's "Item closed" workflow on, moves the card to **Done**.

Keywords: `close`, `closes`, `closed`, `fix`, `fixes`, `fixed`, `resolve`, `resolves`, `resolved`. Merging into any other branch does not close the issue.

## Realistic issue examples

### Story

> **[STORY] US-19 Cancel a reservation**
> Labels: `type:feature` `priority:high` `area:backend` `area:frontend` · Milestone: Sprint 2 · Points: 3
>
> As a customer, I want to cancel a reservation I no longer need, so that I am not charged and someone else can rent the bike.
>
> **Acceptance criteria**
> - [ ] Given my `reserved` booking, when I cancel it, then status becomes `cancelled` and the bike is available for that window.
> - [ ] Given someone else's booking, when I try to cancel it, then 404.
> - [ ] Given an already cancelled booking, then 409.
>
> Blocked by #<US-17>

### Task

> **[TASK] T-18.3 Concurrency smoke test on real PostgreSQL**
> Labels: `type:testing` `priority:critical` `area:backend` `area:database` · Parent: #<US-18>
>
> Start PostgreSQL, load schema + seed, send 10 parallel `POST /api/reservations` for the same bike/window. **Done when** exactly one returns 201 and nine return 409, and the command to run it is in the PR description.

### Bug

> **[BUG] Login form keeps the password after a failed login**
> Labels: `type:bug` `priority:low` `area:frontend` · Milestone: Sprint 2
>
> **Steps:** 1. Open *Log in*. 2. Enter `customer@rideeasy.local` and a wrong password. 3. Submit.
> **Expected:** password field is cleared so the user retypes it.
> **Actual:** the wrong password stays in the field.
> **Environment:** `main`, Chrome, macOS.

*(This bug really exists in the reference code. Fixing it is a good first PR. See exercise 13 in the learning guide.)*

## Issue etiquette

- Search before creating, to avoid duplicates.
- One problem per issue.
- Titles describe the outcome, not the activity: "Reserve a bike", not "Work on reservations".
- Close with a reason: completed (via PR) or **not planned** with a comment.
- Questions and debates go to **Discussions**, not issues.
