# Merge Conflict Example

A **merge conflict** happens when two branches change **the same lines** of the same file and Git can't decide which version to keep. It's normal, not a disaster. Here's a realistic RideEasy conflict you can reproduce.

## The situation

Two developers work in parallel in Sprint 2:

- **Ravi**, branch `feature/125-category-filter` (US-14): adds a `category` query parameter to the bike list.
- **Meera**, branch `feature/126-hide-retired-bikes` (US-09): changes the same query to hide retired bikes.

Both start from this line in `backend/src/routes/bikes.js`:

```js
    const { rows } = await db.query(`SELECT ${BIKE_COLUMNS} ${BIKE_FROM} ORDER BY b.id`);
```

Meera's PR is merged first. Ravi then updates his branch with `main`.

## Reproduce it yourself (in a scratch folder)

```bash
mkdir conflict-demo && cd conflict-demo && git init -b main
printf 'const sql = `SELECT * FROM bikes ORDER BY id`;\n' > bikes.js
git add bikes.js && git commit -m "chore: initial query"

git switch -c feature/126-hide-retired-bikes
printf 'const sql = `SELECT * FROM bikes WHERE status <> '"'"'retired'"'"' ORDER BY id`;\n' > bikes.js
git commit -am "feat(bikes): hide retired bikes"

git switch main
git switch -c feature/125-category-filter
printf 'const sql = `SELECT * FROM bikes WHERE category_id = $1 ORDER BY id`;\n' > bikes.js
git commit -am "feat(bikes): filter by category"

git switch main
git merge feature/126-hide-retired-bikes      # simulates Meera's PR being merged
git switch feature/125-category-filter
git merge main                                 # Ravi updates his branch → conflict!
```

## What Git tells you

```
Auto-merging bikes.js
CONFLICT (content): Merge conflict in bikes.js
Automatic merge failed; fix conflicts and then commit the result.
```

```bash
git status
```
```
You have unmerged paths.
  (fix conflicts and run "git commit")
Unmerged paths:
        both modified:   bikes.js
```

## What the file looks like

```
<<<<<<< HEAD
const sql = `SELECT * FROM bikes WHERE category_id = $1 ORDER BY id`;
=======
const sql = `SELECT * FROM bikes WHERE status <> 'retired' ORDER BY id`;
>>>>>>> main
```

| Marker | Meaning |
|--------|---------|
| `<<<<<<< HEAD` | Start of **your** version (the branch you're on) |
| `=======` | Divider |
| `>>>>>>> main` | End of the **incoming** version (from `main`) |

## Resolve it

The right answer is usually **neither** side alone: combine the intent of both. Both changes are needed: hide retired bikes **and** filter by category.

```js
const sql = `SELECT * FROM bikes WHERE status <> 'retired' AND category_id = $1 ORDER BY id`;
```

1. Edit the file: keep the combined line, **delete all three marker lines**.
2. Check nothing is left: `git diff --check` and search for `<<<<<<<`.
3. Run the tests. A resolution that compiles can still be wrong.
4. Mark as resolved and finish the merge:

```bash
git add bikes.js
git commit                    # Git pre-fills "Merge branch 'main' into feature/125-category-filter"
git push
```

In the real RideEasy code, the final version builds the `WHERE` clause step by step so both conditions work together. See `GET /` in [`backend/src/routes/bikes.js`](../backend/src/routes/bikes.js).

## Conflicts during a rebase

With `git rebase main` the markers look the same, but you finish differently:

```bash
# fix the file, then
git add bikes.js
git rebase --continue
# or give up and return to before the rebase:
git rebase --abort
```

Note: during a rebase, `HEAD` is **main's** version and the other side is **your** commit, the reverse of a merge.

## Resolving in the editor or on GitHub

- **VS Code** shows *Accept Current / Accept Incoming / Accept Both* buttons above each conflict, plus a 3-way merge editor.
- **GitHub** shows *This branch has conflicts that must be resolved* on the PR. For simple conflicts click **Resolve conflicts** and edit in the browser.

## How to have fewer conflicts

- Keep branches **short-lived** (1–3 days) and PRs small.
- `git pull` on `main` and merge it into your branch **daily**.
- Talk: "I'm changing the bike list query today" at stand-up prevents surprises.
- Don't mix reformatting with real changes; whole-file reformatting conflicts with everyone.
- Ask the other author when you're not sure what their change intended.
