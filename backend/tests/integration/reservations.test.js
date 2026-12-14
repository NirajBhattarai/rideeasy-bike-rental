const request = require('supertest');
const { setupTestApp, hoursFromNow } = require('../helpers');

let app;
let adminToken;
let ravi;
let meera;

const register = async (name, email) =>
  (await request(app).post('/api/auth/register').send({ name, email, password: 'secret123' })).body.token;

beforeEach(async () => {
  ({ app } = await setupTestApp());
  adminToken = (await request(app).post('/api/auth/login').send({ email: 'admin@rideeasy.test', password: 'Admin@12345' })).body.token;
  ravi = await register('Ravi', 'ravi@example.com');
  meera = await register('Meera', 'meera@example.com');
});

const reserve = (token, body) => request(app).post('/api/reservations').set('Authorization', `Bearer ${token}`).send(body);
const window = (from, to) => ({ startTime: hoursFromNow(from), endTime: hoursFromNow(to) });

describe('POST /api/reservations (US-17, US-18)', () => {
  test('creates a reservation with the calculated price', async () => {
    const res = await reserve(ravi, { bikeId: 1, ...window(2, 5) });
    expect(res.status).toBe(201);
    expect(res.body.reservation).toMatchObject({ bikeId: 1, bikeName: 'City Cruiser', status: 'reserved', totalPrice: 15 });
  });

  test('requires login', async () => {
    const res = await request(app).post('/api/reservations').send({ bikeId: 1, ...window(2, 5) });
    expect(res.status).toBe(401);
  });

  test('prevents a double booking of the same bike', async () => {
    await reserve(ravi, { bikeId: 1, ...window(2, 5) }).expect(201);
    const res = await reserve(meera, { bikeId: 1, ...window(4, 6) });
    expect(res.status).toBe(409);
  });

  test('allows the same bike right after the previous reservation ends', async () => {
    await reserve(ravi, { bikeId: 1, ...window(2, 5) }).expect(201);
    await reserve(meera, { bikeId: 1, ...window(5, 7) }).expect(201);
  });

  test('rejects a bike under maintenance', async () => {
    const res = await reserve(ravi, { bikeId: 3, ...window(2, 5) });
    expect(res.status).toBe(409);
  });

  test('rejects an unknown bike', async () => {
    expect((await reserve(ravi, { bikeId: 999, ...window(2, 5) })).status).toBe(404);
  });

  test('rejects a start time in the past', async () => {
    expect((await reserve(ravi, { bikeId: 1, ...window(-3, 2) })).status).toBe(400);
  });
});

describe('PATCH /api/reservations/:id/cancel (US-19)', () => {
  test('owner can cancel, which frees the bike again', async () => {
    const { id } = (await reserve(ravi, { bikeId: 1, ...window(2, 5) })).body.reservation;
    const res = await request(app).patch(`/api/reservations/${id}/cancel`).set('Authorization', `Bearer ${ravi}`);
    expect(res.status).toBe(200);
    expect(res.body.reservation.status).toBe('cancelled');
    await reserve(meera, { bikeId: 1, ...window(2, 5) }).expect(201);
  });

  test("another customer cannot cancel someone else's reservation", async () => {
    const { id } = (await reserve(ravi, { bikeId: 1, ...window(2, 5) })).body.reservation;
    const res = await request(app).patch(`/api/reservations/${id}/cancel`).set('Authorization', `Bearer ${meera}`);
    expect(res.status).toBe(404);
  });

  test('cannot cancel twice', async () => {
    const { id } = (await reserve(ravi, { bikeId: 1, ...window(2, 5) })).body.reservation;
    const cancel = () => request(app).patch(`/api/reservations/${id}/cancel`).set('Authorization', `Bearer ${ravi}`);
    await cancel().expect(200);
    expect((await cancel()).status).toBe(409);
  });
});

describe('listing reservations', () => {
  test('customers only see their own reservations', async () => {
    await reserve(ravi, { bikeId: 1, ...window(2, 5) });
    await reserve(meera, { bikeId: 2, ...window(2, 5) });
    const res = await request(app).get('/api/reservations/me').set('Authorization', `Bearer ${ravi}`);
    expect(res.body.reservations).toHaveLength(1);
  });

  test('only admins can list all reservations (US-20)', async () => {
    await reserve(ravi, { bikeId: 1, ...window(2, 5) });
    expect((await request(app).get('/api/reservations').set('Authorization', `Bearer ${ravi}`)).status).toBe(403);
    const res = await request(app).get('/api/reservations').set('Authorization', `Bearer ${adminToken}`);
    expect(res.body.reservations).toHaveLength(1);
  });
});
