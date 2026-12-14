# Non-Functional Requirements

Non-functional requirements (NFRs) describe **how well** the system must work: speed, security, reliability, usability, maintainability. Each has a **measurable** target and a way to check it. An NFR you cannot measure is only a wish.

| ID | Category | Requirement | How we check it |
|----|----------|-------------|-----------------|
| NFR-01 | Performance | API responses for list and search endpoints return in **< 500 ms** with seed data on a student laptop. | Manual timing in Swagger / `curl -w "%{time_total}"` during sprint review |
| NFR-02 | Performance | The availability query uses an index on `reservations (bike_id, start_time, end_time)`. | Schema review; `EXPLAIN` in PostgreSQL |
| NFR-03 | Security | Passwords are stored only as **bcrypt** hashes (cost 10). | Code review; test asserts `password_hash` is never returned |
| NFR-04 | Security | All endpoints that change data require a valid JWT; admin endpoints require the admin role. | Integration tests for 401 and 403 |
| NFR-05 | Security | No secrets in the repository. Configuration comes from environment variables; `.env.example` documents them. | `.gitignore`; PR checklist; GitHub secret scanning |
| NFR-06 | Security | SQL uses **parameterised queries** only (`$1`, `$2`), never string concatenation of user input. | Code review checklist item |
| NFR-07 | Security / privacy | Users cannot see or change other users' reservations; such requests return 404. | Integration test "another customer cannot cancel…" |
| NFR-08 | Reliability | No double booking under concurrent requests. | Concurrency smoke test (10 parallel requests → 1 success) on real PostgreSQL |
| NFR-09 | Reliability | Invalid input never causes a 500; it returns 400 with **all** validation messages. | Integration tests for validation errors |
| NFR-10 | Usability | Every error shown to the user is a readable sentence (e.g. "Bike is already reserved for part of this time"). | Sprint review demo |
| NFR-11 | Usability / accessibility | Forms use `<label>` elements; error messages use `role="alert"`; the app is usable with keyboard only. | Manual check with Tab key |
| NFR-12 | Maintainability | Backend lint passes with zero errors; code follows `CONTRIBUTING.md`. | CI `npm run lint` |
| NFR-13 | Maintainability | Backend test coverage ≥ 80% lines at release. | `npx jest --coverage` in CI (US-30) |
| NFR-14 | Portability | Runs on Node.js 20+ and PostgreSQL 14+ on Windows, macOS and Linux. | CI on Ubuntu; team members on all three OSes |
| NFR-15 | Documentation | Every endpoint is documented in Swagger at `/api/docs`. | Review checklist; sprint review |
| NFR-16 | Data integrity | The database enforces valid statuses, positive rates and `end_time > start_time` with CHECK constraints. | `schema.sql`; CI database job |
| NFR-17 | Time handling | Timestamps are stored as `TIMESTAMPTZ` and exchanged as ISO 8601 in UTC. | Code review; `localInputToIso` test |

## Why NFRs matter in a student project

NFRs are where many real projects fail: the feature "works" but is insecure, slow or impossible to maintain. In RideEasy, NFR-06, NFR-07 and NFR-08 are part of the code review checklist ([`examples/code-review-example.md`](../examples/code-review-example.md)) so every PR is checked against them.
