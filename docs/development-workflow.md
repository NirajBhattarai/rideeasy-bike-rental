# Development Workflow

This is how every change gets from an idea into `main`. It uses the **GitHub Flow** branching model: `main` is always working, and all work happens on short-lived branches merged through pull requests.

```mermaid
flowchart LR
    A[Issue in Ready] --> B[Assign yourself<br/>move to In Progress]
    B --> C[git switch -c feature/N-name]
    C --> D[Code + tests<br/>small commits]
    D --> E[git push<br/>open PR with Closes #N]
    E --> F[CI checks + review]
    F -- changes requested --> D
    F -- approved + green --> G[Squash merge]
    G --> H[Issue auto-closed<br/>card → Done]
    H --> I[Delete branch<br/>git switch main && git pull]
```

The full worked example with every command, commit, review comment and the final merge is in [`examples/issue-to-pr-lifecycle.md`](../examples/issue-to-pr-lifecycle.md).

## 1. Rules for `main`

- **Never push feature work directly to `main`.** Why?
  - Nobody reviews it, so bugs and secrets slip in.
  - CI runs only *after* the damage is done; everyone who pulls gets the broken code.
  - There is no PR, so no link between the code and the issue that explains it.
  - Two people pushing to `main` at once constantly hit conflicts.
- `main` is protected (see [Branch protection](#6-branch-protection-settings)): changes arrive only through approved PRs with green CI.

## 2. Branch naming

```
<type>/<issue-number>-<short-description-in-kebab-case>
```

| Type | Use for | Example |
|------|---------|---------|
| `feature/` | New functionality (stories, tasks) | `feature/123-list-available-bikes` |
| `fix/` | Bug fixes | `fix/131-login-form-keeps-password` |
| `docs/` | Documentation only | `docs/140-api-examples` |
| `test/` | Tests only | `test/142-concurrency-smoke-test` |
| `chore/` | Tooling, dependencies, CI | `chore/118-add-ci-workflow` |
| `refactor/` | Code change without behaviour change | `refactor/150-extract-pricing-service` |

## 3. Commit messages: Conventional Commits

```
<type>(<scope>): <short summary in imperative mood, no full stop>

<optional body: what and why, wrapped at ~72 characters>

<optional footer: Refs #123, BREAKING CHANGE: ...>
```

| Type | Meaning |
|------|---------|
| `feat` | New feature for the user |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `test` | Adding or fixing tests |
| `refactor` | Code change that neither fixes a bug nor adds a feature |
| `chore` | Build, CI, dependencies |
| `style` | Formatting only |

**Scopes** used in RideEasy: `auth`, `bikes`, `categories`, `reservations`, `rentals`, `payments`, `db`, `ui`, `ci`, `docs`, `pm`.

✅ Good:
```
feat(bikes): add available bikes endpoint
fix(reservations): allow back-to-back bookings
test(reservations): cover cancel by another customer
docs(api): document availability reason field
```
❌ Bad: `update`, `fixed stuff`, `WIP`, `final version 2`, `Added the endpoint for available bikes and also fixed tests.`

Use the imperative mood: *"add endpoint"*, not *"added endpoint"*. A good test is that the summary completes the sentence *"If applied, this commit will …"*.

## 4. Pull requests

- Open the PR as soon as you want feedback. Use **Draft** if not ready.
- **Title** = a Conventional Commit (it becomes the squash commit on `main`).
- **Body** uses [the PR template](../.github/PULL_REQUEST_TEMPLATE.md) and contains `Closes #N`.
- Keep PRs **under ~300 changed lines** where possible. Big PRs get worse reviews.
- One PR = one issue. Unrelated fixes go in their own PR.

### Linking keywords

Any of these in the PR description (or a commit message) followed by `#N` links the issue and **closes it when the PR is merged into the default branch (`main`)**:

`close`, `closes`, `closed`, `fix`, `fixes`, `fixed`, `resolve`, `resolves`, `resolved`

- Use one keyword per issue: `Closes #123, closes #124`.
- A PR merged into any other branch does **not** close the issue.
- `Refs #123` or `Part of #123` links without closing, useful when a story needs several PRs.

## 5. Code review

**Author**
1. Review your own diff first on GitHub (*Files changed*).
2. Make sure CI is green and the checklist is ticked.
3. Request a reviewer (sidebar → *Reviewers*).
4. Reply to every comment: either change the code, or explain why not. Push fixes as new commits (don't force-push during review, so reviewers can see what changed).
5. Click **Re-request review** when ready.

**Reviewer**
1. Review within **one working day** (retro action A-1).
2. Use the checklist in [`examples/code-review-example.md`](../examples/code-review-example.md).
3. Choose **Comment**, **Approve**, or **Request changes**.
4. Be kind and specific: explain *why*, suggest *how*, and mark optional points with `nit:`.

## 6. Merge strategy

We use **Squash and merge** (ADR-008):

| Strategy | Result on `main` | We use it? |
|----------|-----------------|-----------|
| Create a merge commit | All branch commits + a merge commit | No, because history gets noisy |
| **Squash and merge** | **One commit per PR**, titled with the PR title | **Yes** |
| Rebase and merge | All branch commits replayed, no merge commit | No |

After merging, click **Delete branch**, then locally:

```bash
git switch main
git pull
git branch -d feature/123-list-available-bikes
```

### Branch protection settings

Repository → **Settings → Branches → Add branch ruleset** (or *Add rule*) for `main`:

- ✅ Require a pull request before merging, with **1 approval**
- ✅ Dismiss stale approvals when new commits are pushed
- ✅ Require status checks to pass: `Backend (lint + tests)`, `Frontend (lint + tests + build)`, `Database (schema + seed on real PostgreSQL)`
- ✅ Require branches to be up to date before merging
- ✅ Block force pushes

**Settings → General → Pull Requests:** allow **squash merging** only; enable **Automatically delete head branches**.

## 7. Git command reference with RideEasy examples

| Command | What it does | Example |
|---------|-------------|---------|
| `git clone <url>` | Download a repository | `git clone https://github.com/OWNER/rideeasy-bike-rental.git` |
| `git status` | What changed? Which branch am I on? | Run it before every commit |
| `git switch <branch>` | Change branch (modern) | `git switch main` |
| `git switch -c <branch>` | Create and switch | `git switch -c feature/123-list-available-bikes` |
| `git checkout <branch>` | Older command that does the same as `switch` (and more) | `git checkout -b fix/131-login-form` |
| `git branch` | List local branches (`-a` includes remote) | `git branch -d feature/123-…` deletes a merged one |
| `git add <files>` | Stage changes for the next commit | `git add backend/src/routes/bikes.js` |
| `git commit -m "…"` | Save staged changes | `git commit -m "feat(bikes): add available bikes endpoint"` |
| `git push -u origin <branch>` | Upload branch; `-u` remembers the remote for later `git push` | `git push -u origin feature/123-list-available-bikes` |
| `git pull` | Download and integrate remote changes | `git switch main && git pull` |
| `git merge <branch>` | Combine another branch into yours (adds a merge commit) | `git merge main` while on your feature branch |
| `git rebase <branch>` | Replay your commits on top of another branch (linear history) | `git rebase main` while on your feature branch |
| `git log --oneline --graph` | See history | |
| `git diff` / `git diff --staged` | See unstaged / staged changes | |
| `git stash` / `git stash pop` | Put changes aside temporarily | Switch branches with uncommitted work |

Hands-on practice: [`examples/git-branching-example.md`](../examples/git-branching-example.md) and [`examples/merge-conflict-example.md`](../examples/merge-conflict-example.md).

## 8. Daily routine

```bash
# Morning: update main, then bring your branch up to date
git switch main
git pull
git switch feature/123-list-available-bikes
git merge main            # or: git rebase main  (only if you haven't pushed, or you know how to force-push safely)

# Work in small steps
cd backend && npm test && npm run lint
git add -p                # review each change before staging it
git commit -m "test(bikes): cover back-to-back reservations"
git push
```

Then **review others' PRs before starting new work**, and update your card on the board.
