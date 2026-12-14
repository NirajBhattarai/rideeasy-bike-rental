# Functional Requirements

Functional requirements say **what the system must do**. Each one is traceable to the user stories that implement it. "Shall" means mandatory for v1.0.

## Traceability overview

| FR | Area | User stories |
|----|------|--------------|
| FR-01 – FR-05 | Accounts and access | US-03, US-04, US-05, US-06, US-28 |
| FR-06 – FR-11 | Fleet management | US-07 – US-11 |
| FR-12 – FR-16 | Search and availability | US-12 – US-16 |
| FR-17 – FR-22 | Reservations | US-17 – US-20 |
| FR-23 – FR-26 | Rentals | US-21 – US-23 |
| FR-27 – FR-29 | Payments | US-24, US-25 |
| FR-30 – FR-32 | Dashboards and reports | US-26, US-27, US-29 |

## Accounts and access

| ID | Requirement | Stories |
|----|-------------|---------|
| FR-01 | The system shall let a visitor register with name, email and password (min. 8 characters). Emails are unique, case-insensitive. | US-03 |
| FR-02 | The system shall authenticate users by email and password and issue a token that expires after 2 hours. | US-04 |
| FR-03 | The system shall support two roles, **customer** and **admin**. Self-registered users are always customers. | US-03, US-05 |
| FR-04 | The system shall restrict fleet management, category management and the full reservation list to admins. | US-05 |
| FR-05 | Admins shall be able to block a customer; blocked customers cannot create reservations. | US-28 |

## Fleet management

| ID | Requirement | Stories |
|----|-------------|---------|
| FR-06 | Admins shall add bikes with name, category, optional description, hourly rate and daily rate (both > 0). | US-07 |
| FR-07 | Admins shall edit any of a bike's fields individually. | US-08 |
| FR-08 | Admins shall retire a bike. Retired bikes are kept for history but hidden from customers. | US-09 |
| FR-09 | Admins shall create categories with unique names. Anyone can list categories. | US-10 |
| FR-10 | A bike shall have exactly one status: `available`, `maintenance` or `retired`. | US-09, US-11 |
| FR-11 | Bikes in `maintenance` or `retired` shall not appear in availability results and shall not be reservable. | US-11 |

## Search and availability

| ID | Requirement | Stories |
|----|-------------|---------|
| FR-12 | Anyone shall be able to list non-retired bikes with category and rates, without logging in. | US-12 |
| FR-13 | Anyone shall be able to view one bike's details. | US-13 |
| FR-14 | Bike lists and availability searches shall be filterable by category. | US-14 |
| FR-15 | The system shall list bikes free for a whole requested window. A bike is **not** free if it has a `reserved` or `active` reservation where `existing.start < requested.end AND existing.end > requested.start`. | US-15 |
| FR-16 | The system shall report whether one bike is free for a window, with a reason if not, and the estimated price. | US-16 |

## Reservations

| ID | Requirement | Stories |
|----|-------------|---------|
| FR-17 | Logged-in customers shall reserve a free bike for a window that starts in the future and lasts at most 7 days. | US-17 |
| FR-18 | The price shall be calculated at booking time: each started hour at the hourly rate, but never more than the daily rate for any 24-hour block (D-05). The price is stored and does not change if rates change later. | US-17, US-08 |
| FR-19 | The system shall never allow two `reserved`/`active` reservations for the same bike with overlapping windows, even under simultaneous requests. | US-18 |
| FR-20 | A customer shall cancel their own reservation while it is `reserved`; admins may cancel any `reserved` reservation. A cancelled reservation no longer blocks the bike. | US-19 |
| FR-21 | Customers shall see only their own reservations; attempts to access others' reservations behave as "not found". | US-19, US-26 |
| FR-22 | Admins shall list all reservations. | US-20 |

## Rentals

| ID | Requirement | Stories |
|----|-------------|---------|
| FR-23 | Admins shall start a rental from a `reserved` reservation, no earlier than 30 minutes before its start time. | US-21 |
| FR-24 | Admins shall complete an `active` rental, recording the actual return time. | US-22 |
| FR-25 | Returns more than 15 minutes after the end time shall incur a late fee of the hourly rate per started hour, capped at the daily rate per started day (D-06). | US-22 |
| FR-26 | Admins shall list active rentals with overdue ones flagged. | US-23 |

## Payments

| ID | Requirement | Stories |
|----|-------------|---------|
| FR-27 | Customers shall pay for a completed rental through a simulated payment provider. | US-24 |
| FR-28 | The system shall store only the last four digits of a card number. | US-24 |
| FR-29 | Customers shall view a receipt for each successful payment. | US-25 |

## Dashboards and reports

| ID | Requirement | Stories |
|----|-------------|---------|
| FR-30 | Customers shall see their reservation and rental history, newest first. | US-26 |
| FR-31 | Customers shall rate a completed rental 1–5 with an optional comment, once per rental. | US-27 |
| FR-32 | Admins shall see revenue, rental count, average duration and top/bottom 5 bikes for a date range. | US-29 |
