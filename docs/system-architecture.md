# System Architecture

RideEasy uses a classic **three-tier architecture**: a React single-page app talks to an Express REST API over HTTP/JSON, and the API stores data in PostgreSQL. It is deliberately simple. There are no microservices, message queues or caches, because a student team can understand and debug every part.

## Context diagram

```mermaid
flowchart LR
    Customer([Customer browser])
    Admin([Admin browser])
    subgraph RideEasy
        FE[React SPA<br/>frontend/]
        API[Express REST API<br/>backend/]
        DB[(PostgreSQL<br/>database/)]
    end
    Customer --> FE
    Admin --> FE
    FE -- "HTTP JSON /api/*<br/>Authorization: Bearer JWT" --> API
    API -- "SQL via pg" --> DB
```

In development, Vite serves the frontend on port 5173 and **proxies** `/api` requests to the API on port 4000, so the browser sees one origin and no CORS setup is needed.

## Backend layers

```mermaid
flowchart TD
    R[HTTP request] --> MW1[express.json body parser]
    MW1 --> RT[Router: routes/*.js]
    RT --> AU[middleware/auth.js<br/>authenticate, requireRole]
    AU --> H[Route handler]
    H --> V[utils/validate.js<br/>check rules → 400]
    H --> S[services/<br/>availability.js, pricing.js]
    H --> Q[(db.query / transaction)]
    H -- throws HttpError --> EH[middleware/errors.js<br/>errorHandler]
    H -- res.json --> OK[JSON response]
    EH --> ERR[JSON error response]
```

| Folder / file | Responsibility | Example |
|---------------|----------------|---------|
| `src/server.js` | Read env vars, create the pg `Pool`, start listening | Only file that touches `process.env.PORT` |
| `src/app.js` | Build the Express app: middleware, routes, error handler. Receives `db` as a parameter | Tests pass an in-memory database here |
| `src/routes/` | One file per resource: HTTP details, SQL, response shape | `bikes.js` |
| `src/middleware/` | Cross-cutting concerns | `authenticate`, `errorHandler` |
| `src/services/` | **Pure business rules** with no HTTP or SQL, so they are easy to unit-test | `calculatePrice`, `overlaps` |
| `src/utils/` | Small helpers | `HttpError`, `check()` |
| `src/openapi.json` | Swagger specification served at `/api/docs` | |

### Why `createApp({ db })`?

Passing the database into the app (**dependency injection**) means:

- production passes a real `pg.Pool` (`server.js`);
- tests pass a fresh **pg-mem** in-memory PostgreSQL loaded with the real `schema.sql` (`tests/helpers.js`).

No mocking library and no database server are needed to run integration tests, which is why CI is fast and simple.

### Error handling

Route handlers `throw new HttpError(status, message, details)`. Express 5 forwards errors from `async` handlers to `errorHandler`, which turns them into `{ "error": "...", "details": [...] }`. Unknown errors are logged and returned as a generic 500, so internal details never leak to the client.

## Frontend structure

| File | Responsibility |
|------|----------------|
| `src/main.jsx` | Mount React |
| `src/App.jsx` | Header navigation, current user, which page is shown |
| `src/api.js` | `fetch` wrapper: adds JWT, throws readable errors |
| `src/format.js` | Money/date formatting, local input → ISO UTC (unit-tested) |
| `src/pages/*.jsx` | One component per screen: Login, Bikes, Reservations, AdminBikes |

No router library or global state library is used. With four screens, `useState` is enough (ADR-009).

## Authentication flow

```mermaid
sequenceDiagram
    participant UI as React UI
    participant API as Express API
    participant DB as PostgreSQL
    UI->>API: POST /api/auth/login {email, password}
    API->>DB: SELECT * FROM users WHERE email = $1
    API->>API: bcrypt.compare(password, password_hash)
    API-->>UI: {user, token} (JWT: {id, role}, expires 2h)
    UI->>UI: localStorage.setItem(token)
    UI->>API: GET /api/reservations/me  Authorization: Bearer <token>
    API->>API: jwt.verify → req.user = {id, role}
    API-->>UI: {reservations}
```

## Key design rules

1. **Availability is computed, not stored.** There is no "is_reserved" flag on bikes. A bike is free for a window if no `reserved`/`active` reservation overlaps it. This avoids flags getting out of sync (D-02).
2. **Prices are stored on the reservation** at booking time, so later price changes do not alter existing bookings.
3. **Double booking is prevented inside a transaction** with a row lock on the bike (D-04).
4. **Soft delete** for bikes (`status = 'retired'`) keeps reservation history intact.
5. **UTC everywhere** in the API and database; local time only in the browser.

## Deployment view (for v1.0)

The course does not require hosting. For a demo, any Node.js host plus a managed PostgreSQL works:

| Component | Local development | Example hosted setup |
|-----------|------------------|---------------------|
| Database | `docker compose up -d` (PostgreSQL 16) | Managed PostgreSQL |
| API | `npm run dev` in `backend/` | Node.js service with `DATABASE_URL`, `JWT_SECRET` env vars |
| Frontend | `npm run dev` in `frontend/` | `npm run build` → static files on any static host, with `/api` routed to the API |
