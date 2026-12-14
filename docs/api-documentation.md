# API Documentation

- **Base URL (local):** `http://localhost:4000`
- **Interactive docs (Swagger UI):** `http://localhost:4000/api/docs`, generated from [`backend/src/openapi.json`](../backend/src/openapi.json). Click **Authorize** and paste a token from `/api/auth/login` to try protected endpoints.
- **Format:** JSON request and response bodies. Times are ISO 8601 strings in UTC, e.g. `2027-01-10T09:00:00.000Z`.
- **Authentication:** `Authorization: Bearer <token>` header.

## Conventions

### Status codes

| Code | Meaning in RideEasy |
|------|---------------------|
| 200 | OK |
| 201 | Created (register, new bike, new category, new reservation) |
| 400 | Invalid input: `details` lists **every** problem |
| 401 | Missing, invalid or expired token; or wrong login |
| 403 | Logged in but not allowed (customer calling an admin endpoint) |
| 404 | Not found, **or** belongs to someone else (we don't reveal it exists) |
| 409 | Conflict with current state: duplicate email, bike already reserved, bike not available, wrong reservation status |
| 500 | Unexpected server error (details are logged, not returned) |

### Error body

```json
{
  "error": "Validation failed",
  "details": ["end must be after start", "start must not be in the past"]
}
```

## Endpoints

| Method | Path | Auth | Story | Description |
|--------|------|------|-------|-------------|
| GET | `/api/health` | — | US-01 | Health check |
| POST | `/api/auth/register` | — | US-03 | Register a customer |
| POST | `/api/auth/login` | — | US-04 | Log in |
| GET | `/api/auth/me` | User | US-04 | Current user |
| GET | `/api/categories` | — | US-10 | List categories |
| POST | `/api/categories` | Admin | US-10 | Create category |
| GET | `/api/bikes?category=` | — | US-12, US-14 | List non-retired bikes |
| GET | `/api/bikes/available?start=&end=&category=` | — | US-15 | Bikes free for a window, with price |
| GET | `/api/bikes/:id` | — | US-13 | Bike details |
| GET | `/api/bikes/:id/availability?start=&end=` | — | US-16 | One bike's availability |
| POST | `/api/bikes` | Admin | US-07 | Add bike |
| PATCH | `/api/bikes/:id` | Admin | US-08, US-11 | Update fields / status |
| DELETE | `/api/bikes/:id` | Admin | US-09 | Retire bike (soft delete) |
| POST | `/api/reservations` | User | US-17, US-18 | Reserve a bike |
| GET | `/api/reservations/me` | User | US-26 | My reservations |
| GET | `/api/reservations` | Admin | US-20 | All reservations |
| PATCH | `/api/reservations/:id/cancel` | Owner/Admin | US-19 | Cancel |

## Examples

The examples use `curl`. On Windows PowerShell use `curl.exe` and escape quotes, or use Swagger UI instead.

### Register

```bash
curl -s -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Asha Sharma","email":"asha@example.com","password":"secret123"}'
```

```json
{
  "user": { "id": 3, "name": "Asha Sharma", "email": "asha@example.com", "role": "customer" },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Log in and keep the token

```bash
TOKEN=$(curl -s -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"customer@rideeasy.local","password":"Customer@123"}' | node -pe 'JSON.parse(require("fs").readFileSync(0)).token')
```

### List bikes available for a window (US-15)

```bash
curl -s "http://localhost:4000/api/bikes/available?start=2027-01-10T09:00:00Z&end=2027-01-10T12:00:00Z&category=1"
```

```json
{
  "start": "2027-01-10T09:00:00.000Z",
  "end": "2027-01-10T12:00:00.000Z",
  "bikes": [
    {
      "id": 1,
      "name": "City Cruiser 01",
      "description": "7-speed, basket, front and rear lights",
      "hourlyRate": 5,
      "dailyRate": 30,
      "status": "available",
      "category": { "id": 1, "name": "City" },
      "estimatedPrice": 15
    }
  ]
}
```

Rules: `start` must not be in the past; `end` must be after `start`; at most 7 days. A bike is excluded when it is not `available` or has a `reserved`/`active` reservation where `existing.start < end AND existing.end > start`.

### Check one bike (US-16)

```bash
curl -s "http://localhost:4000/api/bikes/5/availability?start=2027-01-10T09:00:00Z&end=2027-01-10T12:00:00Z"
```

```json
{
  "bikeId": 5,
  "start": "2027-01-10T09:00:00.000Z",
  "end": "2027-01-10T12:00:00.000Z",
  "available": false,
  "reason": "Bike is under maintenance",
  "estimatedPrice": 27
}
```

### Reserve (US-17)

```bash
curl -s -X POST http://localhost:4000/api/reservations \
  -H "Content-Type: application/json" -H "Authorization: Bearer $TOKEN" \
  -d '{"bikeId":1,"startTime":"2027-01-10T09:00:00Z","endTime":"2027-01-10T12:00:00Z"}'
```

```json
{
  "reservation": {
    "id": 2, "userId": 2, "bikeId": 1, "bikeName": "City Cruiser 01",
    "startTime": "2027-01-10T09:00:00.000Z", "endTime": "2027-01-10T12:00:00.000Z",
    "totalPrice": 15, "status": "reserved", "createdAt": "2027-01-05T18:22:10.512Z"
  }
}
```

Same bike, overlapping window, from another customer → `409 {"error":"Bike is already reserved for part of this time"}`.

### Cancel (US-19)

```bash
curl -s -X PATCH http://localhost:4000/api/reservations/2/cancel -H "Authorization: Bearer $TOKEN"
```

### Admin: add a bike, send to maintenance, retire

```bash
ADMIN=$(curl -s -X POST http://localhost:4000/api/auth/login -H "Content-Type: application/json" \
  -d '{"email":"admin@rideeasy.local","password":"Admin@12345"}' | node -pe 'JSON.parse(require("fs").readFileSync(0)).token')

curl -s -X POST http://localhost:4000/api/bikes -H "Content-Type: application/json" -H "Authorization: Bearer $ADMIN" \
  -d '{"name":"E-Glide 900","categoryId":3,"hourlyRate":15,"dailyRate":85}'

curl -s -X PATCH http://localhost:4000/api/bikes/9 -H "Content-Type: application/json" -H "Authorization: Bearer $ADMIN" \
  -d '{"status":"maintenance"}'

curl -s -X DELETE http://localhost:4000/api/bikes/9 -H "Authorization: Bearer $ADMIN"
```

## Pricing rule (D-05)

```
hours      = ceil((end - start) / 1 hour)
fullDays   = floor(hours / 24)
remainder  = hours mod 24
price      = fullDays × dailyRate + min(remainder × hourlyRate, dailyRate)
```

| Window | Hourly 5, daily 30 | Why |
|--------|--------------------|-----|
| 3 h | 15 | 3 × 5 |
| 1 h 15 min | 10 | started hours → 2 × 5 |
| 10 h | 30 | 50 capped at daily 30 |
| 26 h | 40 | 1 day (30) + 2 h (10) |

## Keeping this document up to date

When a PR adds or changes an endpoint, it must update **both** `backend/src/openapi.json` and this file. That is on the PR checklist.
