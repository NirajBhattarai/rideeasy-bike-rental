# Project Overview

> **RideEasy is an educational simulation.** The company, people, dates and GitHub issue numbers in this repository are illustrative. The code is real and runs.

## What is RideEasy?

RideEasy is a web application for a small bike rental shop. Customers browse bikes, check availability for their dates, reserve, and (from Sprint 3) pick up, return and pay. Admins manage the fleet, categories, prices, reservations and customers, and see simple reports.

## Why does this repository exist?

To teach **how professional software is planned and delivered with GitHub**, not only how to code it. Students follow one realistic project from idea to release:

```
Idea → Requirements → Epics → User stories → Tasks → Issues → Board → Branch → Commits
     → Pull request → Code review → Merge → Sprint review → Retrospective → Release
```

Every artifact on that path exists in this repository as an example you can copy.

## Users

| User | Goal |
|------|------|
| **Customer** | Find a suitable bike for specific dates, reserve it, manage bookings, pay |
| **Admin** (shop staff) | Keep the fleet and prices up to date, handle pick-ups/returns, see what's happening |
| **Visitor** | Browse bikes and prices before registering |

Detailed personas: [`user-personas.md`](user-personas.md).

## Features by epic

| Epic | Highlights | Reference code status |
|------|-----------|----------------------|
| EPIC-01 Setup & Architecture | Repo, CI, schema, seed data | ✅ Done |
| EPIC-02 Authentication | Register, login (JWT), roles, logout | ✅ Done |
| EPIC-03 Bike Management | Add, edit, re-price, maintenance, retire, categories | ✅ Done |
| EPIC-04 Search & Availability | Browse, filter, available-for-window search with price | ✅ Done |
| EPIC-05 Reservations | Reserve, no double booking, cancel, admin list | ✅ Done |
| EPIC-06 Rentals | Pick-up, return, late fee | 🔲 Student exercise |
| EPIC-07 Payments | Simulated payment, receipt | 🔲 Student exercise |
| EPIC-08 Customer Dashboard | History (partly done), feedback | 🟡 Partial |
| EPIC-09 Admin Dashboard | Customers, reports | 🔲 Student exercise |
| EPIC-10 Testing & Deployment | E2E tests, release | 🟡 Partial (CI + API tests) |

The code represents the project **at the end of Sprint 2**. Sprints 3 and 4 are left for students to build using the same workflow.

## Technology

React (Vite) · Node.js + Express · PostgreSQL · JWT · Jest + Supertest + pg-mem · Vitest · Swagger/OpenAPI · GitHub Actions. Reasons for each choice: [`technical-decisions.md`](technical-decisions.md).

## Team and timeline (sample)

- **Team:** 4–6 students in Scrum roles (product owner played by instructor).
- **Duration:** 8 weeks: Sprint 0 (1 week) + Sprints 1–3 (2 weeks each) + Sprint 4 (1 week).
- **Schedule:** [`../project-management/gantt-chart.md`](../project-management/gantt-chart.md).

## Where to go next

| If you want to… | Read |
|---|---|
| Understand the business problem | [`problem-statement.md`](problem-statement.md) |
| See how work is broken down | [`work-item-hierarchy.md`](work-item-hierarchy.md) |
| Start the course | [`student-onboarding.md`](student-onboarding.md) then [`student-learning-guide.md`](student-learning-guide.md) |
| Run the app | [Root README → Getting started](../README.md#getting-started) |
