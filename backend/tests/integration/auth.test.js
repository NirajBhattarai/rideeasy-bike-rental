const request = require('supertest');
const { setupTestApp } = require('../helpers');

let app;
beforeEach(async () => ({ app } = await setupTestApp()));

describe('POST /api/auth/register', () => {
  test('creates a customer and returns a token', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Asha', email: 'Asha@Example.com', password: 'secret123' });

    expect(res.status).toBe(201);
    expect(res.body.user).toEqual({ id: expect.any(Number), name: 'Asha', email: 'asha@example.com', role: 'customer' });
    expect(res.body.token).toEqual(expect.any(String));
    expect(res.body.user.password_hash).toBeUndefined();
  });

  test('rejects a duplicate email with 409', async () => {
    const body = { name: 'Asha', email: 'asha@example.com', password: 'secret123' };
    await request(app).post('/api/auth/register').send(body);
    const res = await request(app).post('/api/auth/register').send(body);
    expect(res.status).toBe(409);
  });

  test('returns every validation error at once', async () => {
    const res = await request(app).post('/api/auth/register').send({ email: 'nope', password: 'short' });
    expect(res.status).toBe(400);
    expect(res.body.details).toHaveLength(3);
  });
});

describe('POST /api/auth/login', () => {
  test('logs in with the correct password', async () => {
    const res = await request(app).post('/api/auth/login').send({ email: 'admin@rideeasy.test', password: 'Admin@12345' });
    expect(res.status).toBe(200);
    expect(res.body.user.role).toBe('admin');
  });

  test('rejects a wrong password with a generic message', async () => {
    const res = await request(app).post('/api/auth/login').send({ email: 'admin@rideeasy.test', password: 'wrong-password' });
    expect(res.status).toBe(401);
    expect(res.body.error).toBe('Invalid email or password');
  });
});

describe('GET /api/auth/me', () => {
  test('requires a token', async () => {
    expect((await request(app).get('/api/auth/me')).status).toBe(401);
  });

  test('rejects a tampered token', async () => {
    const res = await request(app).get('/api/auth/me').set('Authorization', 'Bearer not.a.token');
    expect(res.status).toBe(401);
  });
});
