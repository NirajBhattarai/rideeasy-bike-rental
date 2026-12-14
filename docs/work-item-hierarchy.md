# From Project to Merge: the Work-Item Hierarchy

Professional teams break a big goal into smaller and smaller pieces until each piece is something one person can finish in a day or two. Then they track that piece all the way to the code that delivers it. This page explains every level with a **real RideEasy example**.

```mermaid
flowchart TD
    P[Project<br/>RideEasy v1.0] --> E[Epic<br/>EPIC-04 Bike Search and Availability]
    E --> F[Feature<br/>Time-window availability search]
    F --> S[User story<br/>US-15 List bikes available for a time window]
    S --> T[Task<br/>T-15.3 Add GET /api/bikes/available route]
    T --> I[GitHub Issue<br/>#123 - example number]
    I --> B[Branch<br/>feature/123-list-available-bikes]
    B --> C[Commits<br/>feat bikes: add available bikes endpoint]
    C --> PR[Pull request<br/>feat bikes: implement available bikes API<br/>Closes #123]
    PR --> R[Review<br/>changes requested → fixed → approved]
    R --> M[Merge<br/>squash into main]
    M --> X[Issue #123 closed automatically]
```

> **About issue numbers.** GitHub numbers issues *and* pull requests in one shared sequence, per repository, in the order they are created: #1, #2, #3 … You cannot choose the number. `#123` on this page is an **example**. When you do this yourself, use whatever number GitHub gives your issue. Our planning IDs (`EPIC-04`, `US-15`, `T-15.3`) are ours, and we put them in issue titles so both are visible.

## The levels

| Level | What it is | Size | Who creates it | RideEasy example | Lives in |
|-------|-----------|------|----------------|------------------|----------|
| **Project** | The overall goal with a budget, team and deadline | Months | Sponsor / PM | RideEasy v1.0 in 8 weeks | [`project-charter.md`](../project-management/project-charter.md), GitHub Project board |
| **Epic** | A large business capability | Several sprints / 10–20 points | Product owner | EPIC-04 Bike Search and Availability | Issue labelled `type:epic` |
| **Feature** | A recognisable piece of an epic, as a user would describe it | Usually 1–3 stories | Product owner | "Search by pick-up and return time" | Listed in the epic |
| **User story** | One piece of value from a user's view, with acceptance criteria | ≤ 1 sprint, 1–5 points | Product owner + team | US-15 *As a customer, I want to see which bikes are free for my times, so that I can select a bike* | Issue labelled `type:feature` |
| **Task** | A technical step to deliver a story | ½–2 days, estimated in hours | Developers | T-15.3 *Add `GET /api/bikes/available` route* | Checklist in the story, or its own issue labelled `type:task` |
| **Issue** | GitHub's unit of tracked work: epics, stories, tasks and bugs are all issues | — | Anyone | `#123 [TASK] T-15.3 Add GET /api/bikes/available` | GitHub Issues |
| **Branch** | An isolated line of development for one issue | Lives 1–3 days | The assignee | `feature/123-list-available-bikes` | Git |
| **Commit** | One saved, described change | Minutes–hours of work | The assignee | `feat(bikes): add available bikes endpoint` | Git |
| **Pull request** | A request to merge a branch into `main`, with discussion and CI checks | One issue | The assignee | `feat(bikes): implement available bikes API`, body contains `Closes #123` | GitHub Pull Requests |
| **Review** | Teammates read, comment, request changes or approve | Hours | Reviewers | "Back-to-back bookings should be allowed; please add a test" | PR *Files changed* tab |
| **Merge** | The PR's changes land on `main` | Seconds | Assignee after approval | Squash merge → one commit on `main` | Git / GitHub |

## How the levels connect in GitHub

| Link | How you make it |
|------|-----------------|
| Epic → Story | Epic body has a task list `- [ ] #124` or the story is added as a **sub-issue** of the epic |
| Story → Task | Story body has a task list; bigger tasks become their own issues and sub-issues |
| Issue → Branch | Branch name starts with the issue number, or use **Development → Create a branch** in the issue sidebar |
| Commit → Issue | Mention it in the commit body: `Refs #123` |
| PR → Issue | PR description contains `Closes #123` → the issue appears under *Development* and closes on merge to `main` |
| Issue → Sprint | Milestone and the project *Sprint* field |
| Issue → Board column | Project *Status* field, partly automated by project workflows |

## Why bother with all these levels?

- **Traceability:** six months later, `git blame` on a line leads to a PR, which leads to an issue, which leads to a user story that explains *why* the code exists.
- **Parallel work:** small tasks let five people work at once without stepping on each other.
- **Honest progress:** "4 of 9 stories done" is far more useful than "the backend is about 60% done".
- **Better estimates:** small things are easier to estimate than big things.

## Common mistakes

| Mistake | Better |
|---------|--------|
| One giant issue "Build reservation system" | Epic EPIC-05 with stories US-17 – US-20 and tasks |
| Story without acceptance criteria | Write Given/When/Then before the story enters a sprint |
| Branch called `my-changes` or `test2` | `feature/123-list-available-bikes` |
| Commit message "fix" or "stuff" | `fix(reservations): allow back-to-back bookings` |
| PR without `Closes #N` | Issue stays open and the board is wrong |
| Working directly on `main` | Always branch; `main` is protected |
