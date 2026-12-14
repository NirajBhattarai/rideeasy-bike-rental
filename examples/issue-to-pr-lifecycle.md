# Issue-to-Pull-Request Lifecycle: a Complete Worked Example

This walkthrough follows **one piece of work** from issue to merge: *"Implement API to list available bikes"* (story **US-15**, task **T-15.3**). The final code is the real code in this repository: [`backend/src/routes/bikes.js`](../backend/src/routes/bikes.js) (`GET /available`) and its tests in [`backend/tests/integration/bikes.test.js`](../backend/tests/integration/bikes.test.js).

> **Placeholders.** `#123` (the issue) and `#124` (the PR) are **example numbers**. GitHub assigns real numbers when you create the issue and PR. *Ravi* (developer) and *Meera* (reviewer) are fictional roles.

---

## Step 1: A developer picks up an issue

At the Sprint 2 stand-up, Ravi takes the top **Ready** item on the board:

> **#123 [TASK] T-15.3 Implement API to list available bikes**
> Labels: `type:task` `priority:critical` `area:backend` · Milestone: *Sprint 2 – Search, Availability & Reservations* · Parent: US-15 · Gantt: s215
>
> Add `GET /api/bikes/available?start=&end=[&category=]` returning bikes free for the **whole** window, each with `estimatedPrice`.
>
> **Done when**
> - [ ] Bikes with a `reserved`/`active` reservation overlapping the window are excluded
> - [ ] A reservation ending exactly at `start` does **not** exclude the bike (back-to-back)
> - [ ] Bikes in `maintenance` or `retired` are excluded
> - [ ] 400 for missing/invalid window, past start, `end <= start`, > 7 days
> - [ ] Integration tests + Swagger entry
>
> Depends on T-15.1 (`overlaps`, `validateWindow`) and T-15.2 (`calculatePrice`), both merged.

## Step 2: Assign the issue

Sidebar → **Assignees → assign yourself**, and drag the card **Ready → In Progress**.

```bash
gh issue edit 123 --add-assignee @me
```

## Step 3: Create a branch

```bash
git switch main
git pull
git switch -c feature/123-list-available-bikes
```

(Or: issue sidebar → **Development → Create a branch**, which links it to the issue automatically.)

## Step 4: Implement the code

Ravi writes tests from the acceptance criteria, then the route. His **first version** has two mistakes that review will catch:

```js
// first version: two problems, found in review
router.get('/available', async (req, res) => {
  const { start, end } = validateWindow(req.query.start, req.query.end);
  const { rows } = await db.query(
    `SELECT ${BIKE_COLUMNS} ${BIKE_FROM}
     WHERE b.status <> 'retired'
       AND b.id NOT IN (
         SELECT bike_id FROM reservations
         WHERE status IN ('reserved', 'active')
           AND start_time <= $2 AND end_time >= $1)
     ORDER BY b.id`,
    [start, end],
  );
  res.json({ start, end, bikes: rows.map(toBike) });
});
```

```bash
cd backend && npm test && npm run lint
```

## Step 5: Commit the changes

```bash
git add backend/src/routes/bikes.js backend/tests/integration/bikes.test.js
git commit -m "feat(bikes): add available bikes endpoint" -m "Refs #123"
git add backend/src/openapi.json
git commit -m "docs(api): document GET /api/bikes/available"
git push -u origin feature/123-list-available-bikes
```

## Step 6: Open a pull request

Click **Compare & pull request** or run `gh pr create`.

**Title:** `feat(bikes): implement available bikes API`

## Steps 7 and 8: Reference the issue, add a description and testing evidence

```markdown
## Summary
Adds `GET /api/bikes/available` so customers can see bikes free for their pick-up and return time.

## Related issue
Closes #123

## What changed?
- New route `GET /api/bikes/available?start=&end=` in `routes/bikes.js`
- Reuses `validateWindow()` from T-15.1
- Integration tests for overlap and invalid input; Swagger entry

## Why was it changed?
US-15: customers need to know which bikes they can actually book.

## Implementation details
Non-correlated `NOT IN (SELECT bike_id …)` subquery, because pg-mem (our test DB) doesn't support correlated subqueries (ADR-005).

## Testing performed
cd backend && npm test   →  Tests: 45 passed, 45 total
curl "localhost:4000/api/bikes/available?start=2027-01-26T09:00:00Z&end=2027-01-26T12:00:00Z"  →  7 bikes

## Checklist
- [x] Issue linked (Closes #123)  - [x] Lint passes  - [x] Tests added and passing
- [x] Swagger updated  - [x] No unrelated changes  - [x] No secrets
```

Ravi requests **Meera** as reviewer and moves the card to **In Review**. CI runs: *Backend*, *Frontend* and *Database* checks turn green.

## Step 9: A reviewer examines the code

Meera opens **Files changed**, keeps the issue's *Done when* list next to the diff, and uses the [review checklist](code-review-example.md#review-checklist).

## Step 10: Reviewer requests changes

> **`routes/bikes.js` L47** `start_time <= $2 AND end_time >= $1`
> 🔴 **Blocking:** with `<=`/`>=`, a booking ending 12:00 blocks a search starting 12:00, but the issue says back-to-back must be allowed, and `overlaps()` uses strict `<`/`>`. Please match it and add a test for the 12:00 case.

> **`routes/bikes.js` L45** `b.status <> 'retired'`
> 🔴 **Blocking:** bikes in `maintenance` still appear. Should be `b.status = 'available'`, plus a test with a maintenance bike.

> **`routes/bikes.js` L52** `bikes: rows.map(toBike)`
> 🟡 US-15 requires `estimatedPrice`; `calculatePrice()` is already merged.
>
> 💬 *nit:* US-16 and US-17 will need the same overlap SQL. Consider a shared constant in `services/availability.js`.

Meera submits **Request changes** with: *"Readable and well tested for bad input. Two correctness issues against the acceptance criteria, plus the missing price."*

## Step 11: Developer fixes the requested changes

Ravi replies to each comment and pushes **new commits** (no force-push during review, so the reviewer sees exactly what changed):

```diff
- WHERE b.status <> 'retired'
-   AND b.id NOT IN (
-     SELECT bike_id FROM reservations
-     WHERE status IN ('reserved', 'active')
-       AND start_time <= $2 AND end_time >= $1)
+ WHERE b.status = 'available' AND b.id NOT IN (${CONFLICTING_BIKES_SQL})
```

```js
// services/availability.js: shared, strict comparisons like overlaps()
const CONFLICTING_BIKES_SQL = `SELECT bike_id FROM reservations
  WHERE status IN ('${BLOCKING_STATUSES.join("','")}')
    AND start_time < $2 AND end_time > $1`;

// routes/bikes.js: price per bike
bikes: rows.map((row) => ({
  ...toBike(row),
  estimatedPrice: calculatePrice(start, end, Number(row.hourly_rate), Number(row.daily_rate)),
})),
```

New tests (these are real tests in `bikes.test.js`):

```js
test('returns only available bikes with an estimated price', async () => {
  const res = await request(app).get('/api/bikes/available').query({ start: hoursFromNow(2), end: hoursFromNow(5) });
  expect(res.body.bikes.map((b) => b.name)).toEqual(['City Cruiser', 'Trail Blazer']); // 'Broken Bike' is in maintenance
  expect(res.body.bikes[0].estimatedPrice).toBe(15);
});

test('includes a bike whose reservation ends exactly when the window starts', async () => {
  await reserve(customerToken, 1, hoursFromNow(1), hoursFromNow(2));
  const res = await request(app).get('/api/bikes/available').query({ start: hoursFromNow(2), end: hoursFromNow(4) });
  expect(res.body.bikes.map((b) => b.id)).toContain(1);
});
```

```bash
git commit -am "fix(bikes): allow back-to-back bookings and exclude maintenance bikes"
git commit -am "feat(bikes): include estimated price in available bikes"
git push
```

Then **Re-request review**.

## Step 12: Reviewer approves the PR

Meera opens *Changes since your last review*, sees CI green, and submits **Approve**: *"All three points fixed and covered by tests. Thanks!"*

## Step 13: Merge the PR

Ravi clicks **Squash and merge**. The commit on `main`:

```
feat(bikes): implement available bikes API (#124)
```

Then **Delete branch**, and locally:

```bash
git switch main && git pull
git branch -d feature/123-list-available-bikes
```

## Step 14: GitHub closes the issue automatically

Because the PR body contained `Closes #123` **and the PR was merged into `main`, the default branch**:

- Issue #123 is closed ("Closed as completed by #124") and links the PR under *Development*.
- The project workflow "Item closed" moves the card to **Done**.
- The *Sprint 2* milestone progress goes up, and T-15.3 is ticked on the parent story.

A PR merged into any other branch would **not** close the issue.

## Timeline

| When (sample) | Event | Board |
|---|---|---|
| Mon 25 Jan 09:45 | Ravi assigns #123 | Ready → In Progress |
| Mon 25 Jan 16:20 | PR #124 opened, CI green | In Review |
| Tue 26 Jan 10:05 | Changes requested | In Review |
| Tue 26 Jan 14:30 | Fixes pushed | In Review |
| Tue 26 Jan 15:10 | Approved and squash-merged; #123 closed | Done |

## What this teaches

1. The issue's **acceptance criteria were the review checklist**. Both blocking findings were criteria the first version missed.
2. **Tests prove the fix** and prevent the bug from coming back.
3. **Small PR**: one task, reviewed in under a day.
4. **Traceability**: commit on `main` → PR #124 → issue #123 → US-15 → EPIC-04.
