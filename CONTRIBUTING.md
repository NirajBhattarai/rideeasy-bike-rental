# Contributing to RideEasy

Thanks for contributing! RideEasy is a teaching repository, so **how** you contribute matters as much as **what** you contribute. Every change follows the same path:

**Issue → branch → commits → pull request → review → squash merge**

## 1. Start from an issue

- Every change needs an issue. Search first, then create one with a template (**Issues → New issue**).
- Questions and open-ended ideas go to **Discussions**, not issues.
- Assign yourself only when you start, and move the card to **In Progress**.

## 2. Branch

```bash
git switch main && git pull
git switch -c <type>/<issue-number>-<short-description>
```
Types: `feature`, `fix`, `docs`, `test`, `chore`, `refactor`. Example: `feature/123-list-available-bikes`.

**Never commit directly to `main`.**

## 3. Code conventions

### Backend (`backend/`)
- Express 5, CommonJS (`require`), 2-space indentation, single quotes, semicolons.
- **Routes** (`src/routes/`) handle HTTP and SQL. **Services** (`src/services/`) hold pure business rules with no `req`/`res` or SQL; unit-test them.
- Validate input with `check([...])` from `src/utils/validate.js`; report **all** problems at once.
- Throw `HttpError(status, message)` for expected errors; never send a 500 for bad input.
- SQL: **parameterised only** (`$1`, `$2`). Never put user input into a SQL string.
- Times: accept and return ISO 8601; store `TIMESTAMPTZ` (UTC).
- Money: `NUMERIC` in the database; round to 2 decimals in services.
- Update `src/openapi.json` and `docs/api-documentation.md` when an endpoint changes.

### Frontend (`frontend/`)
- React function components and hooks; one file per page in `src/pages/`.
- All API calls go through `api()` in `src/api.js`.
- Use `<label>` for every input and `role="alert"` for error messages.
- Convert `datetime-local` values with `localInputToIso()` before sending.

### Database (`database/`)
- `schema.sql` must run on an empty PostgreSQL 14+ database; `seed.sql` after it.
- Use CHECK constraints for allowed values.

## 4. Tests and lint

```bash
cd backend  && npm test && npm run lint
cd frontend && npm test && npm run lint && npm run build
```
- New behaviour needs tests. A bug fix needs a test that fails without the fix.
- Backend integration tests use an in-memory PostgreSQL (pg-mem) loaded from `database/schema.sql`. No database server needed.

## 5. Commits: Conventional Commits

```
<type>(<scope>): <imperative summary>
```
Examples: `feat(bikes): add available bikes endpoint`, `fix(reservations): allow back-to-back bookings`, `docs(api): add cancel example`.
Scopes: `auth`, `bikes`, `categories`, `reservations`, `rentals`, `payments`, `db`, `ui`, `ci`, `docs`, `pm`.

## 6. Pull requests

- Title = Conventional Commit (becomes the squash commit on `main`).
- Fill in the template completely, including **`Closes #<issue>`** and testing evidence.
- Aim for **under ~300 changed lines**; one issue per PR; no unrelated changes.
- CI must be green; at least **one approval** is required.
- Reply to every review comment; push fixes as new commits; re-request review.
- The author **squash-merges** after approval and deletes the branch.

## 7. Never commit

- `.env` files, passwords, API keys, tokens (use `.env.example` for documentation).
- `node_modules/`, `dist/`, coverage reports.
- Real personal data. Use made-up names and `example.com` emails.

If you accidentally commit a secret: tell the maintainer immediately, rotate the secret, and remove it from history. Deleting the file in a new commit is **not** enough.

## 8. Code of conduct

Be respectful and constructive. Critique code, not people. Assume good intent. Everyone here is learning.
