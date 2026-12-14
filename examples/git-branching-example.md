# Git Branching Example: a Day of Work on RideEasy

A hands-on session you can type along with. You need Git installed and a clone of the repository (or your fork).

## 0. Get the code

```bash
git clone https://github.com/OWNER/rideeasy-bike-rental.git   # replace OWNER
cd rideeasy-bike-rental
git status
```
```
On branch main
Your branch is up to date with 'origin/main'.
nothing to commit, working tree clean
```

`git status` is your best friend: run it whenever you're unsure.

## 1. Why not just work on `main`?

If you commit straight to `main`:
- your half-finished code is on everyone's `main` as soon as you push;
- nobody reviews it, so bugs and secrets get in;
- CI runs after the damage is done;
- there is no PR linking your code to the issue.

In this repository `main` is **protected**, so a direct push is rejected anyway:

```
remote: error: GH006: Protected branch update failed for refs/heads/main.
```

So: **one branch per issue.**

## 2. Create a branch for your issue

Suppose you picked up the bug *"Login form keeps the password after a failed login"*, and GitHub gave it number **#131** (example).

```bash
git switch main
git pull                                   # make sure main is current
git switch -c fix/131-clear-password-on-login-error
git branch                                 # list local branches; * marks the current one
```
```
* fix/131-clear-password-on-login-error
  main
```

`git checkout -b fix/131-…` is the older equivalent of `git switch -c`. Both work; `switch` only does branch switching, which makes it harder to misuse.

## 3. Make the change

In `frontend/src/pages/LoginPage.jsx`, clear the password when login fails:

```diff
     } catch (err) {
       setError(err.message);
+      setForm({ ...form, password: '' });
     }
```

```bash
git status
```
```
Changes not staged for commit:
        modified:   frontend/src/pages/LoginPage.jsx
```

```bash
git diff                                   # see exactly what changed
```

## 4. Stage and commit

```bash
git add frontend/src/pages/LoginPage.jsx
git status                                 # now under "Changes to be committed"
git commit -m "fix(ui): clear password after failed login" -m "Refs #131"
git log --oneline -3
```

Commit **small, logical steps**. A good commit could be reverted on its own without breaking anything else.

## 5. Push the branch

```bash
cd frontend && npm test && npm run lint && cd ..
git push -u origin fix/131-clear-password-on-login-error
```

`-u` links your local branch to the remote one, so next time a plain `git push` / `git pull` works. Then open the PR on GitHub (`Closes #131`).

## 6. Keep your branch up to date: merge vs. rebase

While you worked, teammates merged other PRs into `main`. Bring those changes into your branch.

```bash
git switch main
git pull
git switch fix/131-clear-password-on-login-error
```

**Option A: merge** (safe, always fine)
```bash
git merge main
```
Creates a *merge commit* on your branch joining both histories. Nothing is rewritten.

**Option B: rebase** (cleaner, rewrites your branch's commits)
```bash
git rebase main
```
Replays your commits **on top of** the latest `main`, as if you'd started today. History is linear.

```
Before:            main:  A---B---C
                                \
                   yours:        D---E

After merge:       A---B---C-------M
                        \         /
                         D-------E

After rebase:      A---B---C---D'---E'
```

**Rule:** rebase only commits that **you alone** have. If you already pushed and someone else might have pulled your branch, use merge. After rebasing a pushed branch you must `git push --force-with-lease` (never plain `--force`), and never do this during a review.

Since we squash-merge PRs, both options give the same single commit on `main`.

## 7. After the PR is merged

```bash
git switch main
git pull                                    # now contains your squashed commit
git branch -d fix/131-clear-password-on-login-error
git fetch --prune                           # forget remote branches deleted on GitHub
```

## Command cheat sheet

| Task | Command |
|------|---------|
| Where am I / what changed? | `git status` |
| Update main | `git switch main && git pull` |
| New branch | `git switch -c feature/<n>-<name>` |
| Switch branch | `git switch <name>` (or `git checkout <name>`) |
| List branches | `git branch` / `git branch -a` |
| See changes | `git diff` / `git diff --staged` |
| Stage | `git add <file>` / `git add -p` (choose hunks) |
| Commit | `git commit -m "type(scope): summary"` |
| Push first time | `git push -u origin <branch>` |
| Get remote changes | `git pull` |
| Combine main into branch | `git merge main` or `git rebase main` |
| Unstage a file | `git restore --staged <file>` |
| Discard local edits to a file | `git restore <file>` ⚠️ can't be undone |
| Park work temporarily | `git stash` … `git stash pop` |
| History | `git log --oneline --graph --all` |
| "I lost a commit!" | `git reflog` |
