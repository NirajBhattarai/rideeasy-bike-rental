# Problem Statement

## Current situation

RideEasy (fictional) is a family-run bike rental shop with **40 bikes** in four categories (city, mountain, electric, kids) and three staff. All bookings are handled by phone or at the counter and written in a **paper diary**. Bike repairs are tracked on a whiteboard. Payments are taken at the till at pick-up.

## Problems

| # | Problem | Evidence (last season) | Who is affected |
|---|---------|------------------------|-----------------|
| P1 | **Double bookings:** two customers promised the same bike for overlapping times | 23 incidents, mostly weekend mornings; 9 customers left without a bike | Customers, staff, reputation |
| P2 | **Bookings only during opening hours** | Staff estimate ~30% of calls come from people who then book elsewhere | Customers, revenue |
| P3 | **Bikes "lost" in maintenance:** booked while still in repair | 6 bookings for bikes that were in the workshop | Customers, staff |
| P4 | **Price confusion:** hourly vs. daily rates calculated by hand | Frequent disputes at the counter; inconsistent charges | Customers, staff |
| P5 | **Late returns not charged consistently** | No record of actual return times | Owner (revenue) |
| P6 | **No business information** | Owner cannot answer "which bikes earn most?" or "how many rentals last month?" | Owner |

## Problem statement

> **Customers** who want to rent a bike **cannot check availability or reserve outside opening hours, and sometimes arrive to find their bike double-booked or in repair.** **Staff** spend time on phone bookings and price calculations, and the **owner** has no reliable data on rentals or revenue.
>
> RideEasy needs a web application where customers can see real-time availability and reserve bikes themselves, where the system guarantees no double booking, and where staff manage the fleet, rentals and payments in one place.

## Goals mapped to problems

| Goal | Solves | Epics |
|------|--------|-------|
| Self-service search and reservation, 24/7 | P2 | EPIC-04, EPIC-05 |
| System-enforced "no overlapping reservations" | P1 | EPIC-05 (US-18) |
| Maintenance status that blocks reservations | P3 | EPIC-03 (US-11) |
| Automatic, consistent pricing rule | P4 | EPIC-04, EPIC-05 (D-05) |
| Recorded pick-up/return times and late fees | P5 | EPIC-06 (D-06) |
| Basic reports | P6 | EPIC-09 |

## How we will know it worked

- 0 double bookings (enforced and tested, US-18).
- At least 50% of reservations made online in the first month (measured from `reservations` table).
- Every rental has a recorded pick-up and return time.
- The owner can see monthly revenue without a spreadsheet.
