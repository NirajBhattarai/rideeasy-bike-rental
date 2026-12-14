# RideEasy: Bike Rental Management System

**A complete, realistic teaching repository for learning how software projects are planned, managed, built, reviewed and delivered with GitHub.**

[![CI](https://github.com/NirajBhattarai/rideeasy-bike-rental/actions/workflows/ci.yml/badge.svg)](https://github.com/NirajBhattarai/rideeasy-bike-rental/actions/workflows/ci.yml)
![License: MIT](https://img.shields.io/badge/license-MIT-green)

> ### ⚠️ This is an educational simulation
> RideEasy is a **fictional** bike rental company. The team members, meetings, dates and decisions are **illustrative examples** written for teaching. Issue and PR numbers such as `#123` in the documents are **placeholders**: GitHub assigns real numbers when you create real issues. The **code is real**: it runs, and its tests pass.

---

## What you'll learn

The primary goal isn't the app. It's the **process** around it:

```
Project → Epic → Feature → User Story → Task → Issue → Branch → Commit → Pull Request → Review → Merge
```

After working through this repository you will be able to:

- turn a business problem into **requirements, epics, user stories and testable acceptance criteria**;
- estimate with **story points** and plan **sprints** and **milestones**;
- read a **Gantt chart**, find the **critical path**, and connect it to GitHub work;
- run a **GitHub Project** board with custom fields and views;
- make and record decisions in **GitHub Discussions**;
- follow a professional **issue → branch → PR → review → merge** workflow with **Conventional Commits**;
- give and receive **code reviews**, resolve **merge conflicts**;
- run **sprint reviews** and **retrospectives**.

## Project at a glance

| | |
|---|---|
| **Product** | Web app where customers find, reserve and rent bikes; admins manage the fleet |
| **Users** | Customers, admins (see [personas](docs/user-personas.md)) |
| **Planning** | 10 epics · 31 user stories · 105 tasks · 99 story points |
| **Schedule** | 8 weeks: Sprint 0 (1 wk) + Sprints 1–3 (2 wks each) + Sprint 4 (1 wk). [Gantt chart](project-management/gantt-chart.md) |
| **Decisions** | 10 sample discussions ([D-01 – D-10](docs/project-discussions.md)) · 10 ADRs ([technical decisions](docs/technical-decisions.md)) |
| **Code status** | Reference MVP = end of **Sprint 2**. Sprints 3–4 are left for students |
| **Project board** | [RideEasy Board](https://github.com/users/NirajBhattarai/projects/3): sample sprint board with real issues, milestones, labels and custom fields |

### Reference implementation status

| Done in the MVP ✅ | Open for students 🔲 |
|---|---|
| Register, login (JWT), roles, logout | Rental pick-up and return with late fee (US-21 – US-23) |
| Admin: add/edit/re-price bikes, maintenance, retire, categories | Simulated payments and receipts (US-24, US-25) |
| Browse, filter, bike details | Feedback (US-27), full rental history (US-26) |
| Availability search for a time window with price | Admin customers and reports (US-28, US-29) |
| Reserve, **no double booking**, cancel, admin reservation list | End-to-end test suite and v1.0 release (US-30, US-31) |

## Technology stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19 + Vite, plain JavaScript |
| Backend | Node.js 20+ · Express 5 · REST |
| Database | PostgreSQL 14+ (Docker Compose uses 16) |
| Auth | JWT (jsonwebtoken) + bcrypt |
| Testing | Jest + Supertest + pg-mem (backend) · Vitest (frontend) |
| API docs | Swagger UI / OpenAPI 3 at `/api/docs` |
| CI | GitHub Actions |

Why these? See [`docs/technical-decisions.md`](docs/technical-decisions.md).

## Getting started

**Prerequisites:** Node.js 20+ (22 recommended), Git, and Docker Desktop *or* a local PostgreSQL 14+.

```bash
git clone https://github.com/NirajBhattarai/rideeasy-bike-rental.git
cd rideeasy-bike-rental

# 1. Database (PostgreSQL 16 with schema + seed data)
docker compose up -d

# 2. Backend API: http://localhost:4000, docs at /api/docs
cd backend
cp .env.example .env          # then set JWT_SECRET to a long random string
npm ci
npm run dev

# 3. Frontend: http://localhost:5173 (in a second terminal)
cd frontend
npm ci
npm run dev
```

**Demo accounts** (seed data only, never use in production):

| Role | Email | Password |
|------|-------|----------|
| Customer | `customer@rideeasy.local` | `Customer@123` |
| Admin | `admin@rideeasy.local` | `Admin@12345` |

**Without Docker:** `createdb rideeasy && psql -d rideeasy -f database/schema.sql -f database/seed.sql`, then set `DATABASE_URL` in `backend/.env`.

**Reset the database:** `docker compose down -v && docker compose up -d`.

### Run the tests

No database is needed for tests: backend integration tests run against an in-memory PostgreSQL (pg-mem) loaded from the real `database/schema.sql`.

```bash
cd backend  && npm test && npm run lint
cd frontend && npm test && npm run lint && npm run build
```

## Screenshots

> Placeholders: add your own after running the app and save them in `docs/images/`.

| Screen | Image |
|--------|-------|
| Bike search with prices | `docs/images/search.png` *(add)* |
| My reservations | `docs/images/reservations.png` *(add)* |
| Admin: manage bikes | `docs/images/admin-bikes.png` *(add)* |
| GitHub Project board | `docs/images/project-board.png` *(add)* |
| Swagger UI | `docs/images/swagger.png` *(add)* |

## Repository structure

```
rideeasy-bike-rental/
├── README.md, CONTRIBUTING.md, LICENSE, docker-compose.yml
├── docs/                       Requirements, design and GitHub how-to guides
│   ├── project-overview.md         problem-statement.md      project-scope.md
│   ├── functional-requirements.md  non-functional-requirements.md
│   ├── user-personas.md            user-stories.md           use-cases.md
│   ├── system-architecture.md      database-design.md        api-documentation.md
│   ├── project-discussions.md      technical-decisions.md    development-workflow.md
│   ├── work-item-hierarchy.md      github-issues-guide.md    github-labels.md
│   ├── github-projects-guide.md    github-discussions-guide.md
│   ├── student-onboarding.md       student-learning-guide.md publishing-checklist.md
├── project-management/         Charter, backlog, epics, sprints, Gantt, milestones, risks
│   ├── project-charter.md  product-backlog.md  epic-breakdown.md  sprint-planning.md
│   ├── gantt-chart.md  milestones.md  task-dependencies.md  risk-register.md  estimation-guide.md
│   └── meeting-notes/  sprint-0-kickoff · sprint-1-planning · sprint-1-review · sprint-1-retrospective
├── examples/                   issue-to-pr-lifecycle · code-review · git-branching · merge-conflict · retrospective
├── .github/
│   ├── ISSUE_TEMPLATE/         epic · user-story · task · bug-report · feature-request (+ config)
│   ├── DISCUSSION_TEMPLATE/    requirements-discussion · technical-design · sprint-retrospective · ideas
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── workflows/ci.yml
├── backend/                    Express API: src/{routes,services,middleware,utils}, tests/{unit,integration}
├── frontend/                   React app: src/{pages,api.js,format.js}
├── database/                   schema.sql, seed.sql
└── scripts/setup-github.sh     Creates labels and milestones with the GitHub CLI
```

## How to use this repository

| You are… | Start here |
|----------|-----------|
| **A student** | [`docs/student-onboarding.md`](docs/student-onboarding.md) → [`docs/student-learning-guide.md`](docs/student-learning-guide.md) (20 exercises) |
| **An instructor** | [`docs/publishing-checklist.md`](docs/publishing-checklist.md) to set up issues, board, milestones and discussions for your class |
| **Curious about the workflow** | [`examples/issue-to-pr-lifecycle.md`](examples/issue-to-pr-lifecycle.md) |

### GitHub Project setup
Create the board with custom fields (Priority, Story Points, Sprint, Epic, Start/Target Date) and views (Board, Table, Roadmap): [`docs/github-projects-guide.md`](docs/github-projects-guide.md). GitHub Projects is **not** a Gantt chart; the dependency-aware plan lives in [`project-management/gantt-chart.md`](project-management/gantt-chart.md).

### Creating issues
Use the five issue forms (**Issues → New issue**) or `gh issue create`. Labels: [`docs/github-labels.md`](docs/github-labels.md). Full guide: [`docs/github-issues-guide.md`](docs/github-issues-guide.md).

### Pull request workflow
Branch `type/<issue>-<name>` → Conventional Commits → PR with `Closes #<issue>` → review → squash merge. See [`docs/development-workflow.md`](docs/development-workflow.md) and [`CONTRIBUTING.md`](CONTRIBUTING.md).

> **Note:** Markdown files and templates do **not** create GitHub Issues, Projects, Milestones or Discussions. Those are created in the GitHub interface or with the GitHub CLI/API. See the [publishing checklist](docs/publishing-checklist.md).

## Contributing

Students and educators are welcome. Please read [`CONTRIBUTING.md`](CONTRIBUTING.md). Every change starts with an issue and arrives through a reviewed pull request.

## License

[MIT](LICENSE). Use, adapt and share it for teaching.
