# Project Discussions (Sample Decisions D-01 – D-10)

> **These are teaching examples. They do not exist on GitHub until you create them.** Each one below is written so you can copy it into a new GitHub Discussion. How to enable Discussions and publish these: [`github-discussions-guide.md`](github-discussions-guide.md).

## Discussions vs. Issues

| | **Discussion** | **Issue** |
|---|---|---|
| Purpose | Talk, explore options, decide | Track a concrete piece of work until it's done |
| Ends with | A decision (marked as answer, or summarised and closed) | A merged PR or a "won't do" close |
| Typical title | "Should pricing be hourly or daily?" | "[STORY] US-17 Reserve a bike" |
| Has assignee, milestone, story points | No | Yes |
| On the project board | Usually not | Yes |

**Rule of thumb:** if you can't yet write acceptance criteria, it's a discussion. Once a discussion is decided, **create or update issues** and link them back.

## Summary

| ID | Question | Category | Decision | Follow-up |
|----|----------|----------|----------|-----------|
| D-01 | Reserve without registering? | Requirements Discussion | No; browsing is public, reserving needs an account | US-12, US-17 |
| D-02 | Availability updates immediately? | Technical Design | Yes; availability is computed from reservations on every request | US-15, ADR-007 |
| D-03 | Cancelled reservations release the bike? | Requirements Discussion | Yes, immediately, because cancelled doesn't block | US-19 |
| D-04 | Prevent double booking? | Technical Design | Transaction + `SELECT … FOR UPDATE` on the bike row | US-18, ADR-007 |
| D-05 | Hourly or daily pricing? | Requirements Discussion | Hourly per started hour, capped at daily rate per 24 h | US-15, US-17 |
| D-06 | Late returns? | Requirements Discussion | 15-min grace, then hourly rate per started hour, capped daily | US-22 |
| D-07 | Simulated or real payment? | Technical Design | Simulated provider; only last 4 digits stored | US-24 |
| D-08 | Block bikes for maintenance? | Requirements Discussion | Yes, `maintenance` status hides and blocks the bike | US-11 |
| D-09 | How to show unavailable bikes? | Ideas | Show in browse list with status; hide from time-window search; explain why | US-12, US-16 |
| D-10 | Authentication strategy? | Technical Design | JWT bearer tokens, bcrypt, 2 h expiry | US-04, ADR-004 |

---

## D-01: Should customers be able to reserve bikes without registering?

**Category:** Requirements Discussion · **Opened in:** Sprint 0 kickoff

**Context.** Persona Daniel (tourist) doesn't want to create an account. The product owner wants as many bookings as possible.

**Problem.** A reservation holds a bike for someone. If we don't know who, no-shows block bikes for real customers, and we can't contact anyone about a cancelled bike.

**Options considered**

| Option | Advantages | Disadvantages |
|--------|-----------|---------------|
| A. Guest checkout (name + email only) | Fastest for tourists | Fake emails; no way to show "my reservations"; extra verification work |
| B. Account required to browse and reserve | Simple, accountable | Visitors leave before seeing anything |
| C. **Browse publicly, account required to reserve** | Visitors see bikes and prices first; reservations are accountable | One extra step at reservation time |

**Team recommendation.** Option C. Registration is a single short form (US-03) and logs you in immediately.

**Final decision.** ✅ **C.** All `GET /api/bikes*` and `/api/categories` endpoints are public; `POST /api/reservations` requires login. Clicking *Reserve* while logged out goes to the login page.

**Follow-up.** US-12 (public browse), US-17 (AC 2: 401 when not logged in). Guest checkout added to the icebox.

---

## D-02: Should bike availability update immediately after reservation?

**Category:** Technical Design · **Opened in:** Sprint 1

**Context.** US-15 shows bikes free for a time window. After someone reserves, others must not see that bike for that window.

**Problem.** Where does "is this bike free?" come from?

**Options considered**

| Option | Advantages | Disadvantages |
|--------|-----------|---------------|
| A. `is_available` flag on `bikes`, set on reserve, cleared on cancel/return | Simple query | A bike can be free in the morning and booked in the afternoon, so one flag can't represent time windows. Flags drift out of sync with reservations |
| B. Nightly job that recalculates availability | Cheap queries | Up to 24 h stale, so double bookings happen |
| C. **Compute from `reservations` on every request** | Always correct; works for any window; nothing to keep in sync | Slightly more complex query; needs an index |

**Team recommendation.** C. With an index on `(bike_id, start_time, end_time)` the query is fast for thousands of reservations.

**Final decision.** ✅ **C.** Availability is computed per request with the overlap rule. So availability is updated *immediately*: as soon as the reservation row is committed, the next search excludes the bike.

**Follow-up.** US-15, US-16; ADR-007; index added in T-02.1.

---

## D-03: Should cancelled reservations release the bike automatically?

**Category:** Requirements Discussion · **Opened in:** Sprint 1

**Context.** Persona Daniel cancels when it rains. The shop wants the bike back on offer.

**Problem.** Does cancelling free the bike, and is there a cancellation deadline or fee?

**Options considered**

| Option | Advantages | Disadvantages |
|--------|-----------|---------------|
| A. Admin manually releases cancelled bikes | Control | Slow; bikes stay blocked when staff are busy |
| B. **Cancellation frees the bike immediately; free cancellation while `reserved`** | Simple; maximises availability | Late cancellations cost the shop a possible rental |
| C. Like B, plus a fee for cancelling < 2 h before start | Fair to the shop | Needs payments (Sprint 3) and policy wording |

**Team recommendation.** B now; revisit C after payments exist.

**Final decision.** ✅ **B.** Because availability is computed (D-02) and `cancelled` is not a blocking status, nothing extra is needed: the bike is free the moment the status changes. Only `reserved` bookings can be cancelled; `active` rentals are completed, not cancelled.

**Follow-up.** US-19. Late-cancellation fee recorded as an idea in the icebox.

---

## D-04: How should we prevent two customers from reserving the same bike?

**Category:** Technical Design · **Opened in:** Sprint 1 · **Risk:** R-03

**Context.** The #1 business problem is double booking (23 last season). US-18 requires it to be impossible, even if two requests arrive at the same millisecond.

**Problem.** "Check for overlap, then insert" has a **race condition**: two requests can both check (both see no overlap) and both insert.

```
Request A: check → no overlap ─────────── insert ✅
Request B:      check → no overlap ───────────── insert ✅   ← double booking!
```

**Options considered**

| Option | Advantages | Disadvantages |
|--------|-----------|---------------|
| A. Check in the application only | Simple | Race condition above |
| B. Unique constraint on `(bike_id, start_time)` | Database-enforced | Only stops *identical* start times; overlaps like 10–12 and 11–13 get through |
| C. **Transaction + `SELECT … FROM bikes WHERE id = $1 FOR UPDATE`, then check, then insert** | Requests for the same bike run one after the other; easy to explain; works with plain SQL | Only safe if every insert uses this code path |
| D. PostgreSQL `EXCLUDE USING gist (bike_id WITH =, tstzrange(start_time, end_time) WITH &&)` | Strongest: the database itself refuses overlaps | Needs `btree_gist` extension, range types and a partial constraint for statuses; harder for students; not supported by pg-mem |

**Team recommendation.** C for v1.0; D as future hardening.

**Final decision.** ✅ **C.** Implemented in `backend/src/routes/reservations.js`. Verified on real PostgreSQL: 10 simultaneous requests for the same bike/window → **1 × 201, 9 × 409**.

**Follow-up.** US-18 (T-18.1 – T-18.4); ADR-007; idea "Add EXCLUDE constraint" in the icebox.

---

## D-05: Should rental pricing be hourly or daily?

**Category:** Requirements Discussion · **Opened in:** Sprint 0

**Context.** Persona Priya rents for 4–6 hours; Daniel for a full day. Staff currently calculate by hand and get it wrong (problem P4).

**Options considered**

| Option | Advantages | Disadvantages |
|--------|-----------|---------------|
| A. Hourly only | Simple | A 10-hour rental costs more than customers expect |
| B. Daily only | Simple | Unfair for a 2-hour ride |
| C. Customer chooses hourly or daily | Flexible | Customers must do maths; disputes |
| D. **Hourly per started hour, automatically capped at the daily rate for each 24 h block** | Always the cheaper option for the customer; no choice to make | Slightly more complex formula |

**Team recommendation.** D: the customer never has to think about it and never overpays.

**Final decision.** ✅ **D.** `price = fullDays × daily + min(remainingHours × hourly, daily)`, where hours are rounded **up**. The price is stored on the reservation at booking time. Maximum rental: 7 days.

**Follow-up.** `calculatePrice()` in `backend/src/services/pricing.js` with unit tests (T-15.2); shown as `estimatedPrice` in US-15/US-16.

---

## D-06: What happens when a customer returns a bike late?

**Category:** Requirements Discussion · **Opened in:** Sprint 2 (for Sprint 3)

**Context.** Problem P5: late returns are not charged; the next customer may be waiting.

**Options considered**

| Option | Advantages | Disadvantages |
|--------|-----------|---------------|
| A. No late fee | Friendly | Revenue loss; encourages lateness |
| B. Fixed penalty (e.g. $20) | Simple | Unfair for 5 minutes late, too cheap for 5 hours |
| C. **15-minute grace, then hourly rate per started hour, capped at the daily rate per started day** | Proportional; consistent with D-05 | Needs actual return time to be recorded |
| D. 1.5 × hourly rate per late hour | Stronger deterrent | Feels punitive; harder to explain |

**Team recommendation.** C.

**Final decision.** ✅ **C.** If the late return blocks the next reservation, the admin offers the next customer another bike (manual for v1.0). Overdue rentals are highlighted for staff (US-23).

**Follow-up.** US-22 (late-fee rule in AC 2), US-23.

---

## D-07: Should payment be simulated or integrated with a real gateway?

**Category:** Technical Design · **Opened in:** Sprint 0

**Context.** The repository is public and the project is educational.

**Options considered**

| Option | Advantages | Disadvantages |
|--------|-----------|---------------|
| A. Real gateway (e.g. Stripe test mode) | Realistic | API keys must be kept secret in a public repo; account setup for each student; external dependency in tests |
| B. **Simulated provider inside the backend** | No secrets; deterministic tests; teaches the flow | Not production-ready |
| C. No payments at all | Least work | Misses an important part of the domain |

**Team recommendation.** B, behind a small interface (`charge(amount, cardNumber) → { status }`) so a real provider could replace it later.

**Final decision.** ✅ **B.** Card numbers ending in `0000` are declined; any other 12–19 digit number succeeds. **Only the last four digits are stored**; the full number is never logged.

**Follow-up.** US-24, US-25; `payments` table design in `database-design.md`.

---

## D-08: Should admins be able to block bikes for maintenance?

**Category:** Requirements Discussion · **Opened in:** Sprint 0

**Context.** Problem P3: six bookings last season were for bikes in the workshop.

**Options considered**

| Option | Advantages | Disadvantages |
|--------|-----------|---------------|
| A. Admin reserves the bike under a fake "maintenance" customer | No new feature | Pollutes reservation data and reports |
| B. **`status = 'maintenance'` on the bike** | Clear; one click; excluded from search and booking | Does not say *until when* |
| C. Maintenance windows table with start/end | Precise planning | More complex; not needed yet |

**Team recommendation.** B now; C if the shop starts planning repairs in advance.

**Final decision.** ✅ **B.** Bikes in maintenance are excluded from availability and cannot be reserved (409). **Existing future reservations are not cancelled automatically.** Staff check them and contact customers (a report of affected reservations is a Sprint 3 idea).

**Follow-up.** US-11.

---

## D-09: How should we handle unavailable bikes?

**Category:** Ideas · **Opened in:** Sprint 1

**Context.** A customer looking at the bike list sees a bike they like. Should they see bikes they can't book?

**Options considered**

| Option | Advantages | Disadvantages |
|--------|-----------|---------------|
| A. Hide every unavailable bike everywhere | Clean | Customers wonder where "their" bike went |
| B. **Browse list shows all non-retired bikes with status; time-window search shows only bookable ones; single-bike check explains why not** | Honest and helpful | Two slightly different lists to explain |
| C. Show everything, grey out unavailable | Complete | Cluttered search results |

**Final decision.** ✅ **B.** Retired bikes are never shown to customers. The availability endpoint returns a `reason` such as "Bike is under maintenance" or "Bike is already reserved for part of this time".

**Follow-up.** US-12, US-15 (AC 3), US-16.

---

## D-10: Which authentication strategy should we use?

**Category:** Technical Design · **Opened in:** Sprint 0

**Context.** Customers and admins log in; the React app calls a JSON API.

**Options considered**

| Option | Advantages | Disadvantages |
|--------|-----------|---------------|
| A. Server sessions with cookie | Revocable; cookie can be `httpOnly` | Needs a session store; CSRF protection; harder to test |
| B. **JWT bearer token** in `Authorization` header | Stateless; easy to call from Swagger, curl and tests | Can't revoke before expiry; token in `localStorage` exposed to XSS |
| C. Third-party login (Google, GitHub OAuth) | No passwords to store | External setup and secrets for every student; overkill |

**Team recommendation.** B with short expiry (2 h), bcrypt for passwords, and the known limitations documented.

**Final decision.** ✅ **B.** Logout deletes the token in the browser. Production hardening (httpOnly cookies, refresh tokens) is out of scope.

**Follow-up.** US-04, US-05, US-06; ADR-004.
