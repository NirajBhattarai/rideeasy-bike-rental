const request = require('supertest');
const { setupTestApp, hoursFromNow } = require('../helpers');

let app;
let adminToken;
let customerToken;

beforeEach(async () => {
  ({ app } = await setupTestApp());
  adminToken = (await request(app).post('/api/auth/login').send({ email: 'admin@rideeasy.test', password: 'Admin@12345' })).body.token;
  customerToken = (await request(app).post('/api/auth/register').send({ name: 'Ravi', email: 'ravi@example.com', password: 'secret123' })).body.token;
});

const reserve = (token, bikeId, startTime, endTime) =>
  request(app).post('/api/reservations').set('Authorization', `Bearer ${token}`).send({ bikeId, startTime, endTime });

describe('GET /api/bikes', () => {
  test('lists bikes with their category', async () => {
    const res = await request(app).get('/api/bikes');
    expect(res.status).toBe(200);
    expect(res.body.bikes).toHaveLength(3);
    expect(res.body.bikes[0]).toMatchObject({ name: 'City Cruiser', hourlyRate: 5, category: { name: 'City' } });
  });

  test('filters by category', async () => {
    const res = await request(app).get('/api/bikes?category=2');
    expect(res.body.bikes.map((b) => b.name)).toEqual(['Trail Blazer']);
  });

  test('returns 404 for an unknown bike', async () => {
    expect((await request(app).get('/api/bikes/999')).status).toBe(404);
  });

  test('returns 400 for a non-numeric id', async () => {
    expect((await request(app).get('/api/bikes/abc')).status).toBe(400);
  });
});

describe('GET /api/bikes/available (US-15)', () => {
  test('returns only available bikes with an estimated price', async () => {
    const res = await request(app).get('/api/bikes/available').query({ start: hoursFromNow(2), end: hoursFromNow(5) });
    expect(res.status).toBe(200);
    expect(res.body.bikes.map((b) => b.name)).toEqual(['City Cruiser', 'Trail Blazer']);
    expect(res.body.bikes[0].estimatedPrice).toBe(15);
  });

  test('excludes a bike reserved for an overlapping window', async () => {
    await reserve(customerToken, 1, hoursFromNow(3), hoursFromNow(6));
    const res = await request(app).get('/api/bikes/available').query({ start: hoursFromNow(2), end: hoursFromNow(4) });
    expect(res.body.bikes.map((b) => b.name)).toEqual(['Trail Blazer']);
  });

  test('includes a bike whose reservation ends exactly when the window starts', async () => {
    await reserve(customerToken, 1, hoursFromNow(1), hoursFromNow(2));
    const res = await request(app).get('/api/bikes/available').query({ start: hoursFromNow(2), end: hoursFromNow(4) });
    expect(res.body.bikes.map((b) => b.id)).toContain(1);
  });

  test('requires start and end', async () => {
    const res = await request(app).get('/api/bikes/available');
    expect(res.status).toBe(400);
  });
});

describe('GET /api/bikes/:id/availability (US-16)', () => {
  test('explains why a bike under maintenance is unavailable', async () => {
    const res = await request(app).get('/api/bikes/3/availability').query({ start: hoursFromNow(2), end: hoursFromNow(3) });
    expect(res.body).toMatchObject({ available: false, reason: 'Bike is under maintenance' });
  });
});

describe('admin bike management (US-07, US-08, US-09, US-11)', () => {
  const newBike = { name: 'E-Glide', categoryId: 1, hourlyRate: 9.5, dailyRate: 60 };

  test('admin can add a bike', async () => {
    const res = await request(app).post('/api/bikes').set('Authorization', `Bearer ${adminToken}`).send(newBike);
    expect(res.status).toBe(201);
    expect(res.body.bike).toMatchObject({ name: 'E-Glide', hourlyRate: 9.5, status: 'available' });
  });

  test('customer cannot add a bike', async () => {
    const res = await request(app).post('/api/bikes').set('Authorization', `Bearer ${customerToken}`).send(newBike);
    expect(res.status).toBe(403);
  });

  test('rejects an unknown category', async () => {
    const res = await request(app).post('/api/bikes').set('Authorization', `Bearer ${adminToken}`).send({ ...newBike, categoryId: 99 });
    expect(res.status).toBe(400);
  });

  test('admin can change price and put a bike into maintenance', async () => {
    const res = await request(app).patch('/api/bikes/1').set('Authorization', `Bearer ${adminToken}`).send({ hourlyRate: 6, status: 'maintenance' });
    expect(res.status).toBe(200);
    expect(res.body.bike).toMatchObject({ hourlyRate: 6, status: 'maintenance' });
  });

  test('rejects an invalid status', async () => {
    const res = await request(app).patch('/api/bikes/1').set('Authorization', `Bearer ${adminToken}`).send({ status: 'stolen' });
    expect(res.status).toBe(400);
  });

  test('retiring a bike hides it from the list', async () => {
    await request(app).delete('/api/bikes/1').set('Authorization', `Bearer ${adminToken}`).expect(200);
    const res = await request(app).get('/api/bikes');
    expect(res.body.bikes.map((b) => b.id)).not.toContain(1);
  });
});

describe('categories (US-10)', () => {
  test('admin can create a category, duplicates are rejected', async () => {
    const create = () => request(app).post('/api/categories').set('Authorization', `Bearer ${adminToken}`).send({ name: 'Electric' });
    expect((await create()).status).toBe(201);
    expect((await create()).status).toBe(409);
    const res = await request(app).get('/api/categories');
    expect(res.body.categories.map((c) => c.name)).toEqual(['City', 'Electric', 'Mountain']);
  });
});
