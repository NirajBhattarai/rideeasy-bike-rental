# Student Learning Guide: 20 Practical Exercises

This course takes you through a real project workflow on RideEasy, from reading requirements to running a retrospective. It assumes **basic Git knowledge** (you've used `clone`, `add`, `commit`, `push`) and a GitHub account.

**Before you start:** complete [`student-onboarding.md`](student-onboarding.md) (set up your copy of the repository and run the app).

## Course map

| Week (sample) | Sprint | Exercises |
|---|---|---|
| 1 | Sprint 0 | 1 – 10: planning skills |
| 2–3 | Sprint 1 (your team's) | 11 – 18: build and review a feature |
| 3 | End of Sprint 1 | 19 – 20: review and retrospective |
| 4–8 | Sprints 2–4 | Repeat 11 – 20 on the open stories (US-21 – US-31) |

**Working in teams:** form teams of 4–6. One member forks or creates the team repository and adds the others as collaborators (Settings → Collaborators). The instructor plays the product owner.

**How to submit:** unless stated otherwise, submit **links** (issue, PR, discussion, project view) in the course's submission system. Links prove the work happened in GitHub.

---

## Exercise 1: Understand the project requirements

- **Learning objective:** Read requirements critically and explain the business problem in your own words.
- **Instructions:**
  1. Read [`problem-statement.md`](problem-statement.md), [`project-scope.md`](project-scope.md) and [`functional-requirements.md`](functional-requirements.md).
  2. Write 5 sentences: who the users are, their main problem, what's in and out of scope.
  3. Find **two** requirements you think are ambiguous and write a question for each (e.g. "FR-20: can a customer cancel 1 minute before the start?").
- **Expected outcome:** A short summary and two sharp questions.
- **Common mistakes:** Summarising the technology instead of the problem; asking questions already answered in the scope document.
- **Submission:** Post your summary and questions as a **Q&A discussion** in your team repo; submit the link.

## Exercise 2: Identify epics and features

- **Learning objective:** Group functionality into epics and features.
- **Instructions:**
  1. *Without* looking at `epic-breakdown.md`, list the epics you'd create from the requirements.
  2. Compare with [`epic-breakdown.md`](../project-management/epic-breakdown.md). Note differences and why.
  3. Propose **one new epic** for a future version (e.g. "Notifications") with description, business value and 3 features.
- **Expected outcome:** Your epic list, a comparison, and one new epic.
- **Common mistakes:** Epics that are technical layers ("Backend", "Database") instead of business capabilities.
- **Submission:** Markdown file `exercises/<your-name>/ex02-epics.md` in a PR (it's fine to merge it), or a gist link.

## Exercise 3: Write user stories

- **Learning objective:** Write stories in the *As a / I want / So that* format that deliver user value.
- **Instructions:**
  1. Read three stories in [`user-stories.md`](user-stories.md).
  2. Write **three new stories** for your new epic from Exercise 2, for at least two different personas from [`user-personas.md`](user-personas.md).
  3. Check each with **INVEST**: Independent, Negotiable, Valuable, Estimable, Small, Testable.
- **Expected outcome:** Three stories with an INVEST note each.
- **Common mistakes:** "As a developer I want a database table" (that's a task); missing *so that*; stories too big for a sprint.
- **Submission:** Add to the same file as Exercise 2.

## Exercise 4: Write acceptance criteria

- **Learning objective:** Write testable acceptance criteria using Given / When / Then.
- **Instructions:**
  1. For each of your three stories write 3–5 acceptance criteria.
  2. Include at least one **error case** and one **edge case** per story (look at US-15 criterion 2 for a boundary example).
  3. Swap with a teammate: could they write an automated test from each criterion? Fix any they can't.
- **Expected outcome:** Criteria that a tester could check without asking you anything.
- **Common mistakes:** "The system should be fast" (not testable); describing the UI layout instead of behaviour; forgetting error cases.
- **Submission:** Same file; mention your reviewer's name.

## Exercise 5: Create GitHub Issues

- **Learning objective:** Turn planned work into GitHub issues using templates.
- **Instructions:**
  1. In your team repo, create the **epic** issue EPIC-06 Rental Management using the *Epic* template.
  2. Create story issues **US-21, US-22, US-23** using the *User story* template, copying content from `user-stories.md`.
  3. Link them: add each story as a **sub-issue** of the epic (or as a task list `- [ ] #N` in the epic).
  4. Note the **real numbers** GitHub assigned. They won't match anyone else's.
- **Expected outcome:** 1 epic + 3 linked stories.
- **Common mistakes:** Inventing issue numbers in text before creating issues; putting all three stories in one issue; leaving acceptance criteria empty.
- **Submission:** Link to the epic issue.

## Exercise 6: Apply labels and priorities

- **Learning objective:** Use a label taxonomy consistently.
- **Instructions:**
  1. Run `./scripts/setup-github.sh OWNER/REPO` (or create labels by hand from [`github-labels.md`](github-labels.md)).
  2. Give each issue from Exercise 5 exactly one `type:`, one `priority:` and at least one `area:` label.
  3. Write a search URL that lists all open Critical/High issues, e.g. `is:open label:priority:high`.
- **Expected outcome:** Fully labelled issues and a working search link.
- **Common mistakes:** Two priority labels on one issue; using `status:` labels instead of the board column.
- **Submission:** The search URL.

## Exercise 7: Create GitHub Milestones

- **Learning objective:** Group work by sprint with milestones and understand their limits.
- **Instructions:**
  1. Create the five milestones from [`milestones.md`](../project-management/milestones.md) (the script in Exercise 6 does this). Adjust dates to your calendar.
  2. Assign US-21 – US-23 to *Sprint 3*.
  3. In 3–4 sentences, explain why a milestone is **not** the same as a sprint.
- **Expected outcome:** Milestones with issues and a correct explanation.
- **Common mistakes:** Believing GitHub runs the sprint for you; forgetting due dates.
- **Submission:** Milestones page link + your explanation.

## Exercise 8: Set up a GitHub Project board

- **Learning objective:** Configure a project with custom fields and views.
- **Instructions:** Follow [`github-projects-guide.md`](github-projects-guide.md) steps 1–6:
  1. Create *RideEasy Board*, link the repo.
  2. Add fields: Priority, Story Points, Sprint, Epic, Start Date, Target Date; set Status options.
  3. Add all your issues; fill in every field.
  4. Create the views *Sprint board*, *Backlog*, *All work by sprint* and *Roadmap*.
  5. Turn on the "Item closed → Done" and "Auto-add" workflows.
- **Expected outcome:** A board where the Story Points sum per sprint is visible.
- **Common mistakes:** Story Points as text (can't sum); Roadmap view without date fields set; forgetting to make the project public.
- **Submission:** Project URL + screenshot of the *All work by sprint* view.

## Exercise 9: Understand the Gantt chart

- **Learning objective:** Read dependencies and the critical path.
- **Instructions:**
  1. Read [`gantt-chart.md`](../project-management/gantt-chart.md).
  2. Answer: (a) Which tasks run in parallel in week 4? (b) If `s217` (reservation API) takes 2 days longer, which milestone moves and by how much? (c) If `s326` (customer dashboard) takes 2 days longer, does the release move? Why?
  3. Add a new task "US-32 Notifications" (3 days, after `s324`) to the Mermaid chart, open a PR, and check it renders on GitHub.
  4. Set *Start/Target Date* on your Sprint 3 issues to match the chart; compare with the Roadmap view.
- **Expected outcome:** Correct answers and a rendering chart.
- **Common mistakes:** Confusing the Roadmap view with a real Gantt chart (no dependencies); Mermaid syntax errors from special characters like `:` or `#` in task names.
- **Submission:** Answers + PR link.

## Exercise 10: Participate in a project discussion

- **Learning objective:** Reach a decision by comparing options.
- **Instructions:**
  1. Enable Discussions and create the categories ([`github-discussions-guide.md`](github-discussions-guide.md)).
  2. Publish **D-06** (late returns) from [`project-discussions.md`](project-discussions.md) in *Requirements Discussion*.
  3. Every team member comments with a reasoned opinion on one option.
  4. The product owner (instructor or a chosen student) posts the decision; create/link the follow-up issue (US-22).
- **Expected outcome:** A discussion with ≥ 4 comments, a clear decision and a linked issue.
- **Common mistakes:** "+1" comments without reasons; never writing down the decision; making the decision in chat instead of on GitHub.
- **Submission:** Discussion link.

## Exercise 11: Pick up an assigned issue

- **Learning objective:** Start work the professional way.
- **Instructions:**
  1. At your stand-up, take one **Ready** issue (good first issue: *[BUG] Login form keeps the password after a failed login*. Create it from the example in [`github-issues-guide.md`](github-issues-guide.md) if it doesn't exist).
  2. Assign yourself; move the card to **In Progress**.
  3. Re-read the acceptance criteria; ask in a comment if anything is unclear **before** coding.
- **Expected outcome:** Assigned issue in *In Progress*, with clarifying comments if needed.
- **Common mistakes:** Assigning yourself five issues; starting without reading the criteria.
- **Submission:** Issue link.

## Exercise 12: Create a feature branch

- **Learning objective:** Branch correctly from an up-to-date `main`.
- **Instructions:** Follow [`git-branching-example.md`](../examples/git-branching-example.md) steps 2–5:
  ```bash
  git switch main && git pull
  git switch -c fix/<issue-number>-clear-password-on-login-error
  ```
- **Expected outcome:** Branch on GitHub named by the convention.
- **Common mistakes:** Branching from an old `main`; working on `main` by accident (check `git status`!); spaces or capitals in branch names.
- **Submission:** Branch URL.

## Exercise 13: Implement a feature

- **Learning objective:** Implement against acceptance criteria with tests.
- **Instructions:**
  1. Fix the login bug (or implement your assigned story).
  2. Add or update a test. For backend stories add Jest tests like those in `backend/tests/`.
  3. Run `npm test` and `npm run lint` in the folders you changed.
  4. Make small Conventional Commits (`fix(ui): clear password after failed login`).
- **Expected outcome:** Working change + tests, green locally.
- **Common mistakes:** One giant commit "done"; changing unrelated files; committing `.env` or `node_modules`.
- **Submission:** Branch link with commits visible.

## Exercise 14: Open a Pull Request

- **Learning objective:** Write a PR a reviewer can review quickly.
- **Instructions:**
  1. Push and open a PR to `main`. Title: Conventional Commit.
  2. Fill in **every** section of the template, including `Closes #<issue>` and testing evidence (paste test output).
  3. Request a reviewer; move the card to **In Review**.
  4. Wait for CI. If red, fix it before asking for review.
- **Expected outcome:** PR with green CI, linked issue (shown under *Development*) and reviewer requested.
- **Common mistakes:** `Closes` missing or with the wrong number; empty "Testing performed"; PR against the wrong branch.
- **Submission:** PR link.

## Exercise 15: Review another student's PR

- **Learning objective:** Give useful, kind, specific feedback.
- **Instructions:**
  1. Review a teammate's PR using the checklist in [`code-review-example.md`](../examples/code-review-example.md).
  2. Check out their branch locally and run the tests: `git fetch && git switch <their-branch> && npm test`.
  3. Leave at least **3 comments**: at least one praise, one question or suggestion, and severity markers (🔴/🟡/💬).
  4. Submit **Request changes** or **Approve**.
- **Expected outcome:** A review the author can act on without asking what you meant.
- **Common mistakes:** "LGTM" without reading; style nitpicks only; harsh tone; approving with failing CI.
- **Submission:** Link to your review.

## Exercise 16: Address review feedback

- **Learning objective:** Respond to review professionally.
- **Instructions:**
  1. Reply to every comment (fix or reasoned answer).
  2. Push fixes as **new commits** (no force-push during review).
  3. Click **Re-request review**.
- **Expected outcome:** All conversations resolved; reviewer approves.
- **Common mistakes:** Silently ignoring comments; force-pushing so the reviewer can't see what changed; arguing in long threads instead of talking.
- **Submission:** PR link showing the conversation.

## Exercise 17: Merge the PR

- **Learning objective:** Merge safely and clean up.
- **Instructions:**
  1. With approval and green CI, click **Squash and merge**; check the commit message is the PR title.
  2. Delete the branch on GitHub and locally (`git branch -d …`).
  3. Verify the issue closed **automatically** and the card moved to **Done**.
- **Expected outcome:** One new commit on `main`, issue closed by the PR.
- **Common mistakes:** Merging without approval (branch protection should block this. If it doesn't, fix the settings); "Create a merge commit" instead of squash; closing the issue by hand.
- **Submission:** Link to the commit on `main`.

## Exercise 18: Update the project board

- **Learning objective:** Keep the board truthful.
- **Instructions:**
  1. Check every card you own: right column, right assignee, dates filled.
  2. Add `status:blocked` + a comment to anything blocked.
  3. In the *All work by sprint* view, write down Done points vs. committed points.
- **Expected outcome:** The board matches reality; you know the sprint's progress in points.
- **Common mistakes:** Cards in *In Progress* for merged work; Done items still open.
- **Submission:** Screenshot of *Sprint board* + your points numbers.

## Exercise 19: Conduct a sprint review

- **Learning objective:** Demonstrate working software and collect feedback.
- **Instructions:**
  1. Use the agenda in [`sprint-planning.md`](../project-management/sprint-planning.md) and the example [`sprint-1-review.md`](../project-management/meeting-notes/sprint-1-review.md).
  2. Demo **from `main`**, story by story, against the acceptance criteria.
  3. Record velocity, carried-over items and feedback; create issues for new feedback.
  4. Close the sprint milestone after moving open issues.
- **Expected outcome:** Review notes in `project-management/meeting-notes/sprint-N-review.md` (via PR).
- **Common mistakes:** Demoing from a local branch; showing code instead of behaviour; not recording feedback.
- **Submission:** PR link with the notes.

## Exercise 20: Conduct a sprint retrospective

- **Learning objective:** Improve how the team works.
- **Instructions:**
  1. Collect input in a *Sprint Retrospective* discussion the day before.
  2. Run a 45-minute retro using one format from [`sprint-retrospective-example.md`](../examples/sprint-retrospective-example.md).
  3. Start by checking the previous retro's actions.
  4. Agree on **max 3 actions**, each with an owner and a check date.
- **Expected outcome:** Retro notes with actions; actions checked next sprint.
- **Common mistakes:** Blaming individuals; 10 action items nobody does; skipping the follow-up.
- **Submission:** PR link with `meeting-notes/sprint-N-retrospective.md`.

---

## Assessment rubric (suggested)

| Criterion | Excellent (4) | Good (3) | Needs work (1–2) |
|-----------|--------------|----------|------------------|
| Traceability | Every PR links an issue; every issue has epic, labels, milestone | Most linked | Work outside issues |
| Issue quality | Testable criteria, estimates, dependencies | Criteria mostly testable | Vague issues |
| Git hygiene | Conventional commits, small PRs, no direct pushes | Minor slips | Giant commits, pushes to main |
| Code review | Specific, kind, catches real problems | Some useful comments | "LGTM" only |
| Board accuracy | Always matches reality | Occasionally stale | Not maintained |
| Scrum events | Notes with decisions and followed-up actions | Notes exist | Missing |
