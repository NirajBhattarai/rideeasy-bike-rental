# Student Onboarding

Welcome to RideEasy! Do this once, in your first session (about 45 minutes). Then continue with [`student-learning-guide.md`](student-learning-guide.md).

## 1. What you're joining

RideEasy is a **simulated** software project: a bike rental web app built by a student Scrum team over 8 weeks. The code in this repository represents the project **at the end of Sprint 2**. Your team will plan and build Sprints 3–4 (rentals, payments, dashboards, release) using the same GitHub workflow.

Read these three first (15 minutes):
1. [`project-overview.md`](project-overview.md)
2. [`work-item-hierarchy.md`](work-item-hierarchy.md)
3. [`examples/issue-to-pr-lifecycle.md`](../examples/issue-to-pr-lifecycle.md)

## 2. Tools checklist

| Tool | Version | Check |
|------|---------|-------|
| Git | any recent | `git --version` |
| Node.js | 20 or newer (22 recommended) | `node -v` |
| A GitHub account | — | You can log in at github.com |
| GitHub CLI (optional, recommended) | — | `gh --version`, then `gh auth login` |
| Docker Desktop **or** PostgreSQL 14+ | — | `docker --version` or `psql --version` |
| A code editor | VS Code recommended | |

Configure Git once:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"   # the email on your GitHub account
git config --global init.defaultBranch main
```

## 3. Get your team's copy

One person per team:
1. Click **Use this template** (if the instructor made this a template repository) or **Fork** on the original repository.
2. Settings → **Collaborators** → add teammates (and the instructor).
3. Settings → **General → Features** → enable **Issues** and **Discussions**.
4. Follow [`publishing-checklist.md`](publishing-checklist.md) steps 3–11 to set up labels, milestones and the project board.

Everyone:

```bash
git clone https://github.com/<team-owner>/rideeasy-bike-rental.git
cd rideeasy-bike-rental
```

## 4. Run the tests (no database needed)

```bash
cd backend && npm ci && npm test && npm run lint && cd ..
cd frontend && npm ci && npm test && npm run lint && cd ..
```

You should see all backend and frontend tests pass. If not, ask in **Discussions → Q&A** with the full error.

## 5. Run the app

```bash
docker compose up -d                       # PostgreSQL with schema + seed data
cp backend/.env.example backend/.env       # then change JWT_SECRET to a random string
cd backend && npm run dev                  # API on http://localhost:4000
# new terminal:
cd frontend && npm run dev                 # UI on http://localhost:5173
```

Log in with the demo accounts:
- Customer: `customer@rideeasy.local` / `Customer@123`
- Admin: `admin@rideeasy.local` / `Admin@12345`

Try: search for a bike tomorrow 10:00–13:00, reserve it, see it under *My reservations*, cancel it. As admin, add a bike and send one to maintenance. Explore the API at http://localhost:4000/api/docs.

No Docker? Create a database yourself and load the SQL:
```bash
createdb rideeasy
psql -d rideeasy -f database/schema.sql -f database/seed.sql
# then set DATABASE_URL in backend/.env, e.g. postgres://<user>:<password>@localhost:5432/rideeasy
```

## 6. Team agreements (read before your first PR)

- No work without an issue; no issue without acceptance criteria.
- Never push to `main`. Branch → PR → review → squash-merge.
- Review others' PRs before starting new work each day.
- Keep your board cards honest.
- Ask early. A question in Q&A after 30 minutes stuck beats 3 hours alone.

Full rules: [`CONTRIBUTING.md`](../CONTRIBUTING.md) and [`development-workflow.md`](development-workflow.md).

## 7. Your first tasks

1. Introduce yourself in **Discussions → General**.
2. Do exercises 1–4 of the learning guide.
3. Pick a *good first issue*: the known bug "Login form keeps the password after a failed login".
