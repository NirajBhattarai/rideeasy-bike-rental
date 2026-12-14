# Code Review Example

Code review is where teammates read each other's changes **before** they reach `main`. It catches bugs, spreads knowledge ("now two people understand the booking code") and keeps the codebase consistent.

## Review checklist

Copy this into your head (or a comment) for every PR.

**Scope and linkage**
- [ ] PR links its issue (`Closes #N`) and does only what the issue asks.
- [ ] Title is a Conventional Commit; PR is small enough to review (~300 lines).

**Correctness**
- [ ] Every acceptance criterion in the issue is implemented **and** tested.
- [ ] Edge cases: empty input, boundaries (back-to-back times, exactly 7 days), wrong status, unknown id.
- [ ] Errors return the right status code (400 / 401 / 403 / 404 / 409) with a readable message.

**Security (NFR-03 – NFR-07)**
- [ ] SQL uses parameters (`$1`), never string-concatenated user input.
- [ ] Protected routes use `authenticate` / `requireRole('admin')`.
- [ ] Users can't read or change other users' data.
- [ ] No secrets, passwords or tokens in code, logs or tests.

**Tests and quality**
- [ ] New behaviour has tests; tests would fail without the change.
- [ ] CI is green; `npm run lint` passes.
- [ ] Names are clear; no dead code, `console.log` debugging or commented-out code.

**Docs**
- [ ] Swagger (`openapi.json`) and `docs/api-documentation.md` updated for API changes.

## How to write review comments

| Do | Don't |
|----|-------|
| Comment on the code: "This query includes maintenance bikes" | Comment on the person: "You forgot again" |
| Explain **why** and suggest **how** | Just "wrong" or "fix this" |
| Mark severity: 🔴 blocking, 🟡 should fix, 💬 `nit:` optional | Leave the author guessing what's required |
| Ask questions when unsure: "Is it intended that…?" | Assume the worst |
| Praise good things too | Only ever criticise |

Use GitHub's **suggestion** feature for small fixes. In a line comment, click the ± icon:

````markdown
```suggestion
    let where = `b.status = 'available' AND b.id NOT IN (${CONFLICTING_BIKES_SQL})`;
```
````

The author can click **Commit suggestion**.

## Example review: PR "feat(reservations): allow customers to cancel reservations" (Closes #<US-19 issue>)

The first version of the cancel endpoint:

```js
router.patch('/:id/cancel', async (req, res) => {
  const { rows } = await db.query('SELECT * FROM reservations WHERE id = ' + req.params.id);
  if (!rows.length) throw new HttpError(404, 'Reservation not found');
  await db.query("UPDATE reservations SET status = 'cancelled' WHERE id = $1", [req.params.id]);
  res.json({ ok: true });
});
```

### Review comments

> 🔴 **L2, SQL injection (NFR-06).** `req.params.id` is concatenated into the SQL. `/api/reservations/1;DROP TABLE users/cancel` becomes executable SQL. Please use `WHERE r.id = $1` with `[Number(req.params.id)]`, and validate the id with `isPositiveInt` first so `/abc/cancel` returns 400.

> 🔴 **L3, any logged-in user can cancel anyone's booking (NFR-07, US-19 AC 2).** We need `reservation.user_id === req.user.id || req.user.role === 'admin'`. For someone else's reservation please return **404**, not 403, so ids can't be probed. A test "another customer cannot cancel" would lock this in.

> 🔴 **L4, status not checked (US-19 AC 3).** Cancelling an `active` or `completed` rental, or cancelling twice, should be 409 "Only reserved bookings can be cancelled". 

> 🟡 **L5, response.** Other endpoints return the resource (`{ reservation }`). Returning the updated reservation keeps the API consistent and lets the UI refresh without another request.

> 💬 **nit:** consider the shared `SELECT_RESERVATION` query so the response includes `bikeName`.

**Review decision:** Request changes.
**Summary comment:** *"Thanks, the flow is right and it's nicely small. Three blocking issues: one security, one privacy, one business rule. All are in the acceptance criteria or NFRs. Each needs a test. Ping me when updated."*

### After the fixes

The final version is what's in [`backend/src/routes/reservations.js`](../backend/src/routes/reservations.js) (`PATCH /:id/cancel`), with tests *"owner can cancel, which frees the bike again"*, *"another customer cannot cancel someone else's reservation"* and *"cannot cancel twice"* in `reservations.test.js`.

**Approval comment:**

> ✅ All points addressed. Nice touch re-using the shared query. The new tests fail on the old code (I checked by reverting locally). Approving.

## Responding to a review as the author

- Reply to **every** comment: "Fixed in `a1b2c3d`" or a reasoned disagreement.
- Don't take it personally. The review is about the code.
- If you disagree, explain once; if still stuck, ask the tech lead or move it to a discussion. Don't fight in comments.
- Mark conversations **Resolved** only after the fix is pushed (or let the reviewer resolve them, per team agreement).
