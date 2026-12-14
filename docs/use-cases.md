# Use Cases

A **use case** describes, step by step, how an actor uses the system to reach a goal, including what happens when things go wrong. User stories say *what* and *why*; use cases add the detailed *how* and the alternative paths. They are especially useful for writing tests.

## Use case diagram

```mermaid
flowchart LR
    V((Visitor))
    C((Customer))
    A((Admin))
    PG[[Simulated payment provider]]

    subgraph RideEasy
      UC1([UC-01 Register])
      UC2([UC-02 Log in])
      UC3([UC-03 Search available bikes])
      UC4([UC-04 Reserve a bike])
      UC5([UC-05 Cancel a reservation])
      UC6([UC-06 Manage bikes])
      UC7([UC-07 Handle pick-up and return])
      UC8([UC-08 Pay for a rental])
    end

    V --> UC1
    V --> UC3
    C --> UC2
    C --> UC3
    C --> UC4
    C --> UC5
    C --> UC8
    A --> UC2
    A --> UC5
    A --> UC6
    A --> UC7
    UC8 --> PG
```

---

## UC-01 Register

| | |
|---|---|
| **Actor** | Visitor |
| **Stories** | US-03 |
| **Precondition** | Visitor is not logged in |
| **Postcondition** | A customer account exists and the visitor is logged in |

**Main flow**
1. Visitor clicks **Log in / Register**, then **Register**.
2. Visitor enters name, email and password.
3. System validates the input.
4. System checks the email is not already used.
5. System stores the user with a hashed password and role `customer`.
6. System returns a token; the UI shows the visitor as logged in.

**Alternative flows**
- **3a. Invalid input:** system shows every problem at once (e.g. "password must be at least 8 characters"); visitor corrects and resubmits.
- **4a. Email already registered:** system shows "An account with this email already exists"; visitor can log in instead.

---

## UC-02 Log in

| | |
|---|---|
| **Actor** | Customer or Admin |
| **Stories** | US-04, US-06 |
| **Postcondition** | User holds a valid token for 2 hours |

**Main flow**
1. User enters email and password.
2. System finds the user and verifies the password hash.
3. System returns a JWT containing user id and role.
4. UI stores the token and shows role-appropriate navigation.

**Alternative flows**
- **2a. Unknown email or wrong password:** system shows "Invalid email or password" (same message for both).
- **Later. Token expires:** the next protected request returns 401; UI asks the user to log in again.

---

## UC-03 Search available bikes

| | |
|---|---|
| **Actor** | Visitor or Customer |
| **Stories** | US-12, US-14, US-15, US-16 |
| **Precondition** | None |

**Main flow**
1. User opens the bike list (all non-retired bikes are shown).
2. User optionally chooses a category.
3. User picks a pick-up and return time and clicks **Check availability**.
4. System validates the window.
5. System returns bikes with status `available` and no blocking reservation overlapping the window, each with an estimated price.
6. UI shows the results with a **Reserve** button.

**Alternative flows**
- **4a. Return before pick-up, start in the past, or longer than 7 days:** system shows the validation message.
- **5a. No bikes free:** UI shows "No bikes match."; user changes dates or category.

---

## UC-04 Reserve a bike

| | |
|---|---|
| **Actor** | Customer |
| **Stories** | US-17, US-18 |
| **Precondition** | UC-03 completed; bike shown as available |
| **Postcondition** | A `reserved` reservation exists with a stored price; the bike no longer appears for that window |

**Main flow**
1. Customer clicks **Reserve** on a bike.
2. System checks the customer is logged in.
3. System starts a transaction and locks the bike row.
4. System checks the bike is `available` and has no overlapping reservation.
5. System calculates the price, saves the reservation and commits.
6. UI shows "Reserved City Cruiser 01 for $15.00."

**Alternative flows**
- **2a. Not logged in:** UI goes to the login page (UC-02), then the customer searches again.
- **4a. Someone else reserved it a moment ago:** system rolls back and returns "Bike is already reserved for part of this time"; UI shows the message; customer picks another bike.
- **4b. Bike was sent to maintenance meanwhile:** "Bike is under maintenance and cannot be reserved".

**Sequence**

```mermaid
sequenceDiagram
    actor C as Customer
    participant UI as React UI
    participant API as Express API
    participant DB as PostgreSQL

    C->>UI: Click "Reserve"
    UI->>API: POST /api/reservations {bikeId, startTime, endTime} + Bearer token
    API->>API: authenticate, validate window
    API->>DB: BEGIN
    API->>DB: SELECT * FROM bikes WHERE id = $1 FOR UPDATE
    Note over API,DB: A second request for the same bike waits here
    API->>DB: SELECT bike_id FROM reservations WHERE overlapping AND status IN (reserved, active)
    alt no conflict
        API->>DB: INSERT INTO reservations ...
        API->>DB: COMMIT
        API-->>UI: 201 Created {reservation}
        UI-->>C: "Reserved ... for $15.00"
    else conflict
        API->>DB: ROLLBACK
        API-->>UI: 409 Conflict
        UI-->>C: "Bike is already reserved for part of this time"
    end
```

---

## UC-05 Cancel a reservation

| | |
|---|---|
| **Actor** | Customer (own) or Admin (any) |
| **Stories** | US-19 |
| **Precondition** | Reservation status is `reserved` |
| **Postcondition** | Status is `cancelled`; bike is free for that window |

**Main flow**
1. Customer opens **My reservations** and clicks **Cancel**.
2. System checks the reservation belongs to the customer (or the user is admin).
3. System checks the status is `reserved`.
4. System sets status `cancelled`.
5. UI refreshes the list.

**Alternative flows**
- **2a. Not the owner:** "Reservation not found" (404).
- **3a. Already cancelled / active / completed:** "Only reserved bookings can be cancelled".

---

## UC-06 Manage bikes

| | |
|---|---|
| **Actor** | Admin |
| **Stories** | US-07 – US-11 |

**Main flow (add)**
1. Admin opens **Manage bikes**, fills in name, category, rates, description.
2. System validates and checks the category exists.
3. System saves the bike with status `available`; it appears in the fleet list.

**Other flows**
- **Edit / re-price:** admin changes fields; only sent fields change; existing reservations keep their stored price.
- **Maintenance:** admin clicks **Send to maintenance**; bike disappears from availability searches. **Mark available** reverses it.
- **Retire:** admin clicks **Retire**; bike is hidden from customers but kept for history.

---

## UC-07 Handle pick-up and return *(Sprint 3, open for students)*

| | |
|---|---|
| **Actor** | Admin |
| **Stories** | US-21, US-22, US-23 |

**Main flow**
1. Customer arrives; admin finds the reservation and clicks **Start rental** (allowed from 30 minutes before start).
2. System sets status `active` and records `picked_up_at`.
3. Customer returns; admin clicks **Complete rental**.
4. System records `returned_at`, calculates the late fee (rule D-06), sets status `completed`.

**Alternative flows**
- **1a. More than 30 minutes early:** "Too early to start this rental".
- **4a. Returned within 15 minutes after end:** late fee 0.

---

## UC-08 Pay for a rental *(Sprint 3, open for students)*

| | |
|---|---|
| **Actor** | Customer; Simulated payment provider |
| **Stories** | US-24, US-25 |
| **Precondition** | Rental is `completed` and unpaid |

**Main flow**
1. Customer opens the completed rental and enters a test card number.
2. System sends amount and card to the simulated provider.
3. Provider approves; system stores a `succeeded` payment with the last four digits only.
4. UI shows the receipt.

**Alternative flows**
- **3a. Card number ends in `0000`:** provider declines; payment stored as `failed`; customer may retry.
- **1a. Already paid:** "This rental is already paid" (409).
