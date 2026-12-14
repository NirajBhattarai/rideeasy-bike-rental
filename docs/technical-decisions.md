# Technical Decisions (Architecture Decision Records)

An **Architecture Decision Record (ADR)** captures one important technical decision: the context, the options, what we chose and the consequences. ADRs answer the question every new team member asks: *"Why on earth did they do it this way?"*

Rules:
- ADRs are **never edited after acceptance** except to change their status. If we change our mind, we write a new ADR that **supersedes** the old one.
- Product/business decisions are recorded as discussions D-01 – D-10 in [`project-discussions.md`](project-discussions.md). ADRs that come from a discussion link to it.

| ADR | Decision | Status |
|-----|----------|--------|
| ADR-001 | Single repository (monorepo) for frontend, backend, database and docs | Accepted |
| ADR-002 | Express.js for the API | Accepted |
| ADR-003 | Plain SQL with `pg`, no ORM | Accepted |
| ADR-004 | JWT bearer tokens for authentication | Accepted (from D-10) |
| ADR-005 | pg-mem for integration tests, real PostgreSQL in a separate CI job | Accepted |
| ADR-006 | Soft delete for bikes | Accepted |
| ADR-007 | Compute availability from reservations; lock bike row when booking | Accepted (from D-02, D-04) |
| ADR-008 | Squash merge with Conventional Commit PR titles | Accepted |
| ADR-009 | React + Vite without a router or state library | Accepted |
| ADR-010 | JavaScript, not TypeScript | Accepted |

---

## ADR-001 Monorepo

- **Context:** Five students, one product. Separate repos would mean separate issues, boards and PRs for one feature that touches API and UI.
- **Decision:** One repository with `backend/`, `frontend/`, `database/`, `docs/`, `project-management/`.
- **Consequences:** ✅ One issue → one PR can change API, UI and docs together. ✅ One board. ⚠️ CI must run per folder (`working-directory`). ⚠️ Two `package.json` files to install.

## ADR-002 Express.js

- **Context:** Students know basic JavaScript; the API is small (~20 endpoints).
- **Options:** Express · Fastify · NestJS.
- **Decision:** **Express 5.** Most tutorials and Stack Overflow answers use it; Express 5 passes errors from `async` handlers to the error middleware without extra wrappers.
- **Consequences:** ✅ Minimal concepts. ⚠️ No built-in validation or structure, so we define conventions in `CONTRIBUTING.md` (routes/services/middleware).

## ADR-003 Plain SQL, no ORM

- **Context:** Learning SQL is a course goal; queries are simple except the overlap check.
- **Options:** Raw SQL with `pg` · Knex (query builder) · Prisma/Sequelize (ORM).
- **Decision:** **`pg` with parameterised SQL** (`$1`, `$2`).
- **Consequences:** ✅ Students see exactly what runs. ✅ No generated code or migrations tool to learn. ⚠️ Mapping rows to JSON by hand (`toBike`). ⚠️ Schema changes are applied by editing `schema.sql`; Sprint 3 adds a simple migration script.

## ADR-004 JWT bearer tokens

- **From:** [D-10](project-discussions.md#d-10-which-authentication-strategy-should-we-use).
- **Decision:** Stateless JWT (`{ id, role }`, 2 h expiry, HS256 with `JWT_SECRET`), sent as `Authorization: Bearer`. Passwords hashed with bcrypt.
- **Consequences:** ✅ No session table. ✅ Easy to test with Supertest. ⚠️ Tokens cannot be revoked before expiry; logout only deletes the token in the browser. ⚠️ Token in `localStorage` is readable by injected scripts (XSS); acceptable for a teaching project, documented as a known limitation.

## ADR-005 pg-mem for tests

- **Context:** Integration tests should hit real SQL, but students should not need a running PostgreSQL to run `npm test`, and CI should stay simple.
- **Options:** Mock the database · Run tests against a PostgreSQL service · **pg-mem** (in-memory PostgreSQL emulator).
- **Decision:** Tests use **pg-mem** loaded with the real `database/schema.sql`. A separate CI job runs `schema.sql` and `seed.sql` on real PostgreSQL 16.
- **Consequences:** ✅ `npm test` works anywhere in ~3 seconds. ✅ Schema is tested, not mocked. ⚠️ pg-mem does not support everything. In Sprint 1 a correlated subquery failed there, so we rewrote it as `NOT IN (SELECT …)`, which is also easier to read. ⚠️ pg-mem does not really lock rows, so the concurrency guarantee is checked separately on real PostgreSQL (T-18.3, risk R-07).

## ADR-006 Soft delete for bikes

- **Context:** Reservations reference bikes. Deleting a bike would break history or need cascading deletes.
- **Decision:** `DELETE /api/bikes/:id` sets `status = 'retired'`. Retired bikes are hidden from customers.
- **Consequences:** ✅ History intact. ⚠️ Every customer-facing query must exclude `retired` (covered by tests).

## ADR-007 Computed availability and row locking

- **From:** [D-02](project-discussions.md#d-02-should-bike-availability-update-immediately-after-reservation) and [D-04](project-discussions.md#d-04-how-should-we-prevent-two-customers-from-reserving-the-same-bike).
- **Decision:** No availability flag is stored. A bike is free if no `reserved`/`active` reservation overlaps. Creating a reservation runs in a transaction that first does `SELECT … FROM bikes WHERE id = $1 FOR UPDATE`, then checks overlaps, then inserts.
- **Consequences:** ✅ Availability is always consistent with reservations. ✅ Concurrent requests for the *same* bike are serialised (verified: 10 parallel requests → 1 success, 9 × 409). ⚠️ Correctness depends on every insert going through this code path; a database `EXCLUDE` constraint would enforce it even for manual SQL (future hardening).

## ADR-008 Squash merge and Conventional Commits

- **Decision:** PRs are **squash-merged**; the PR title must follow Conventional Commits (`feat(bikes): …`). Merge commits and rebase-merge are disabled in repository settings.
- **Consequences:** ✅ `main` history is one readable commit per PR. ✅ Students can make messy "wip" commits on their branch. ⚠️ Individual branch commits are not kept on `main` (they remain visible in the PR).

## ADR-009 React + Vite, no router or state library

- **Context:** Four screens; the focus is on workflow, not frontend architecture.
- **Decision:** Vite for dev server/build, React with `useState`/`useEffect` only, page switching with a `page` state variable.
- **Consequences:** ✅ Very little to learn. ⚠️ No deep links (refresh returns to the bike list). If the UI grows past ~6 screens, a later ADR should introduce React Router.

## ADR-010 JavaScript, not TypeScript

- **Context:** Mixed experience; TypeScript adds a compile step and type errors that distract from the workflow lessons.
- **Decision:** Plain JavaScript (CommonJS in the backend, ES modules in the frontend). ESLint catches common mistakes.
- **Consequences:** ✅ Lower barrier. ⚠️ Some bugs found at runtime instead of compile time; tests compensate. Migrating to TypeScript is a good stretch goal.

---

## ADR template

```markdown
## ADR-0XX Title

- **Status:** Proposed | Accepted | Superseded by ADR-0YY
- **Context:** What problem or force makes this decision necessary?
- **Options:** A · B · C
- **Decision:** What we chose and the main reason.
- **Consequences:** ✅ good results · ⚠️ costs and risks we accept.
```
