# Risk Register

A **risk** is something that *might* happen and would hurt the project if it did. We list risks early, score them, decide what to do now to make them less likely or less harmful (**mitigation**), and what to do if they happen anyway (**contingency**). The register is reviewed at every sprint planning meeting.

**Scoring:** Probability (P) and Impact (I) are each 1 (low) to 3 (high). **Score = P × I.** 6–9 = high (review weekly), 3–4 = medium, 1–2 = low.

| ID | Risk | Category | P | I | Score | Mitigation | Contingency | Owner | Status |
|----|------|----------|---|---|-------|------------|-------------|-------|--------|
| R-01 | Team members unfamiliar with Git branching and PRs cause lost work or broken `main` | People | 3 | 2 | **6** | Git workshop in Sprint 0; branch protection on `main`; [`examples/git-branching-example.md`](../examples/git-branching-example.md) | Pair the person with a confident teammate; recover lost work with `git reflog` | Scrum master | Open |
| R-02 | Estimates are too optimistic; Sprint 1 velocity lower than planned | Schedule | 3 | 2 | **6** | Plan only ~30 points per sprint; split stories over 5 points | Move lowest-priority stories (Low first) to the next sprint; protect the critical path | Product owner | Open |
| R-03 | Double booking under concurrent requests | Technical | 2 | 3 | **6** | Decision D-04: transaction + row lock; concurrency test T-18.3 | Hot-fix with a database `EXCLUDE` constraint; cancel the later booking and contact the customer | Tech lead | Mitigated (Sprint 2) |
| R-04 | Scope creep: stakeholders ask for real payments, notifications, mobile app | Scope | 2 | 3 | **6** | Clear out-of-scope list in [`docs/project-scope.md`](../docs/project-scope.md); new ideas go to Discussions → Ideas, then the icebox | Product owner says "next release"; trade an equal-sized story out if something must come in | Product owner | Open |
| R-05 | A team member is unavailable (illness, exams) | People | 2 | 2 | 4 | No single owner of a whole area; every PR reviewed by someone else, so knowledge is shared | Re-assign their issues at stand-up; reduce sprint scope | Scrum master | Open |
| R-06 | Merge conflicts from long-lived branches | Technical | 2 | 2 | 4 | Small PRs (< 300 lines); merge within 2 days; `git pull --rebase` daily | Resolve with the author of the other change; see [`examples/merge-conflict-example.md`](../examples/merge-conflict-example.md) | Tech lead | Open |
| R-07 | Tests pass on pg-mem but fail on real PostgreSQL | Technical | 2 | 2 | 4 | CI `database` job runs schema and seed on PostgreSQL 16; concurrency smoke test on real PostgreSQL | Fix SQL to the subset both support; add a real-DB test for the case | Tech lead | Mitigated |
| R-08 | Secrets (JWT secret, DB password) committed to the public repo | Security | 2 | 3 | **6** | `.env` in `.gitignore`; `.env.example` only; PR checklist item; GitHub secret scanning enabled | Rotate the secret immediately; remove it from history; notify the instructor | Every developer | Open |
| R-09 | Time-zone bugs in reservation times | Technical | 2 | 2 | 4 | Store `TIMESTAMPTZ`; API accepts and returns ISO 8601 UTC; frontend converts local input with `localInputToIso()` | Add failing test reproducing the bug before fixing | Backend dev | Mitigated |
| R-10 | Board not kept up to date, so status is unclear | Process | 3 | 1 | 3 | Built-in project workflows move items on PR merge; board review at every stand-up | Scrum master updates during stand-up | Scrum master | Open |
| R-11 | Free CI minutes or a dependency outage block merges | External | 1 | 2 | 2 | Small, cached CI jobs; lock files committed | Run the same commands locally and attach output to the PR; merge after CI recovers | Tech lead | Open |

## How to add a risk

1. Open a discussion or mention it in stand-up.
2. Add a row with the next ID (R-12, …) in a pull request: `docs(pm): add risk R-12 vendor API change`.
3. If the mitigation needs work, create a `type:task` issue and link it in the *Mitigation* column.

## Risk review log

| Date (sample) | Change |
|---------------|--------|
| 2027-01-08 | Register created at Sprint 0 review (R-01 – R-10). |
| 2027-01-22 | R-02 confirmed: Sprint 1 delivered 27 of 30 points (US-10 carried over with its PR already in review). Sprint 2 commitment: 31 new points + US-10. |
| 2027-01-22 | R-07 added after a pg-mem quirk (correlated subqueries not supported) was found in Sprint 1. |
| 2027-02-05 | R-03 and R-09 marked *Mitigated* after Sprint 2 tests. |
