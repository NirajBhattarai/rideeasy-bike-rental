# Publishing Checklist: Making RideEasy a Live GitHub Teaching Repository

Pushing this repository to GitHub gives you **files**. Almost everything that makes it a *managed project* (issues, milestones, the project board, discussions) lives in GitHub's database, not in Git, and **must be created separately**.

## What Git push creates vs. what you must create

| Object | Created by `git push`? | How to create it |
|--------|------------------------|------------------|
| Code, docs, Markdown, Mermaid charts | ✅ Yes | — |
| Issue templates, PR template, discussion forms | ✅ Yes (they activate automatically) | — |
| GitHub Actions CI | ✅ Yes (runs on the next push/PR) | — |
| Repository itself, visibility | ❌ | Browser or `gh repo create` |
| Issues (epics, stories, tasks, bugs) | ❌ | Browser forms or `gh issue create` |
| Labels | ❌ | `scripts/setup-github.sh` or browser |
| Milestones | ❌ | `scripts/setup-github.sh` or browser |
| Discussions (feature + categories + posts) | ❌ | Settings + browser |
| GitHub Project, fields, views, workflows | ❌ | Browser (partly `gh project`) |
| Branch protection / rulesets | ❌ | Settings → Rules / Branches |
| Releases and tags | ❌ (tags can be pushed) | `gh release create` or browser |

## The checklist

### 1. Create a public GitHub repository
```bash
gh repo create OWNER/rideeasy-bike-rental --public \
  --description "RideEasy: a teaching repository for GitHub project management"
```
Or in the browser: **+ → New repository**, name `rideeasy-bike-rental`, **Public**, *no* README/licence (we have them).

### 2. Push the code
```bash
git remote add origin git@github.com:OWNER/rideeasy-bike-rental.git   # or the https URL
git push -u origin main
```
Then open **Actions** and confirm the CI workflow ran green.

### 3. Enable GitHub Issues
Settings → General → Features → ✅ **Issues** (on by default for new repos). Check **Issues → New issue** shows the five templates.

### 4. Enable GitHub Discussions
Settings → General → Features → ✅ **Discussions** → *Set up discussions*. Create categories per [`github-discussions-guide.md`](github-discussions-guide.md).

### 5. Create labels and milestones
```bash
./scripts/setup-github.sh OWNER/rideeasy-bike-rental
```

### 6. Create a GitHub Project
Follow [`github-projects-guide.md`](github-projects-guide.md) steps 1–2 (*RideEasy Board*, public, linked to the repo).

### 7. Configure custom fields
Status options, Priority, Story Points, Sprint, Epic, Start Date, Target Date (guide step 3).

### 8. Create board and roadmap views
Sprint board, Backlog, All work by sprint, Roadmap, My work, Blocked (guide step 6). Turn on the built-in workflows (step 5).

### 9. Create issues and add them to the project
At minimum, create the 10 **epics** and the Sprint 3–4 **stories** (US-21 – US-31) that students will build, plus the known bug. Optionally also create US-01 – US-20 and close them as completed to show history.

```bash
gh issue create --title "[EPIC] EPIC-06 Rental Management" --label "type:epic,priority:high" \
  --milestone "Sprint 3 – Rentals, Payments & Admin" --body "See project-management/epic-breakdown.md#epic-06-rental-management"
```
With auto-add enabled, new issues join the project automatically; otherwise add them (guide step 4). Fill in the fields using [`user-stories.md`](user-stories.md) and [`gantt-chart.md`](../project-management/gantt-chart.md).

### 10. Publish the sample discussions
Post D-01 … D-10 from [`project-discussions.md`](project-discussions.md) in their categories, with the decision as the final comment, labelled as teaching examples.

### 11. Add the project link to the README
Replace the *Project board* placeholder in `README.md` with your project URL, commit through a PR.

### Recommended extras
- Settings → **Rules / Branches**: protect `main` (PR + 1 approval + required CI checks) as in [`development-workflow.md`](development-workflow.md#branch-protection-settings).
- Settings → General → Pull Requests: allow **squash merging** only; **automatically delete head branches**.
- Settings → General: tick **Template repository** so students can click *Use this template*.
- Settings → Code security: enable **secret scanning** and **Dependabot alerts**.
- Replace `OWNER` in `.github/ISSUE_TEMPLATE/config.yml` with the repository owner.
- Add topics: `education`, `software-engineering`, `scrum`, `github-projects`, `express`, `react`.
