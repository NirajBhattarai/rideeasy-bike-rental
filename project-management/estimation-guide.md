# Estimation Guide

## Why story points instead of hours?

People are bad at predicting hours but quite good at comparing: "this is about twice as big as that". **Story points** measure the *relative size* of a story, which combines:

- **Effort:** how much work there is,
- **Complexity:** how hard it is to get right,
- **Uncertainty:** how much we do not know yet.

After a sprint or two, the team's **velocity** (points finished per sprint) turns points into a forecast: if we finish ~30 points per sprint and 60 points remain, we need about two more sprints.

## The scale

We use a modified Fibonacci sequence: **1, 2, 3, 5, 8, 13**. The gaps grow because uncertainty grows with size; there is no point arguing about 6 vs. 7.

| Points | Meaning | RideEasy reference story |
|--------|---------|--------------------------|
| **1** | Trivial, well understood, a few lines | US-06 Logout (remove the token, update the header) |
| **2** | Small, one layer, clear | US-08 Edit bike (one PATCH endpoint and tests) |
| **3** | Normal story touching API + tests + UI | US-03 Registration |
| **5** | Several parts, an edge case or two, some risk | US-15 Available bikes (overlap rule, pricing, edge cases) |
| **8** | Large, many parts or real uncertainty: consider splitting | *(none planned; US-17 + US-18 were one 8 originally, see below)* |
| **13** | Too big for a sprint. **Must be split** before it enters a sprint | The original "Reservations" story before splitting |

**Rule:** stories of 8 or more points are split before Sprint planning. Example: the original story *"Reserve and manage bookings" (13)* was split into US-17 Reserve (5), US-18 No double booking (5) and US-19 Cancel (3).

## Planning poker (how we estimate in Sprint 0)

1. The product owner reads the story and its acceptance criteria.
2. The team asks questions (2–3 minutes).
3. Everyone privately picks a card (1, 2, 3, 5, 8, 13, or **?** for "I don't understand").
4. Everyone reveals at once.
5. If the numbers differ, the **highest** and **lowest** voters explain their reasoning. This is where hidden work gets discovered (*"Did you remember we need a concurrency test?"*).
6. Vote again. Usually the team converges in two rounds; if not, take the higher number or split the story.

Free online tools exist for remote planning poker, or use fingers on a video call.

## Estimating tasks

Tasks (T-xx.y) are estimated in **hours** during sprint planning, because by then the work is concrete. A task over **8 hours** should be split. Points are for stories; hours are for tasks. Do not add task hours together to get story points.

## Velocity and capacity

| Term | Meaning | Example |
|------|---------|---------|
| **Velocity** | Points of stories *fully done* in a sprint. Partly done stories count 0 | Sprint 1: 27 points (US-10 was not finished on time) |
| **Capacity** | Hours available this sprint, after holidays, exams, etc. | 5 people × 10 h/week × 2 weeks = 100 h, minus 10 h for exams = 90 h |
| **Commitment** | Points the team takes into a sprint, based on velocity *and* capacity | Sprint 2: 31 points |

## Common estimation mistakes

- **Estimating only coding.** Tests, review, documentation and fixing review comments are part of the story.
- **Letting one person estimate.** The point of poker is to surface different views.
- **Converting points to hours** ("1 point = 4 hours"). Then points become hours with extra steps, and teams start gaming them.
- **Re-estimating finished stories** to make velocity look better. Keep the original estimate and learn from the difference.
- **Comparing velocity between teams.** Each team's points are their own scale.

## Story points in GitHub

GitHub has no built-in story points. We add a **Number** field called *Story Points* to the GitHub Project (see [`docs/github-projects-guide.md`](../docs/github-projects-guide.md)). In a board or table view grouped by Sprint, GitHub shows the **sum** of a number field per group, which gives the sprint total.
