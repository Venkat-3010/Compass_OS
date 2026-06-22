import request from 'supertest';
import app from '../src/app';

// NOTE: beforeAll/afterAll and beforeEach(clearDatabase) are handled by tests/setup.ts
// We must NOT rely on data created in a previous test — clearDatabase runs between each test.

// Helper to register a fresh user for each test
async function registerUser(email: string) {
  const res = await request(app).post('/api/auth/register').send({
    firstName: 'Test',
    lastName: 'User',
    email,
    password: 'Password123!',
  });
  return res;
}

describe('Auth API', () => {
  it('POST /api/auth/register creates a user', async () => {
    const res = await registerUser('register@example.com');
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.accessToken).toBeDefined();
    expect(res.body.data.user.email).toBe('register@example.com');
  });

  it('POST /api/auth/login returns tokens', async () => {
    await registerUser('login@example.com');
    const res = await request(app).post('/api/auth/login').send({
      email: 'login@example.com',
      password: 'Password123!',
    });
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.accessToken).toBeDefined();
    expect(res.body.data.refreshToken).toBeDefined();
  });

  it('POST /api/auth/login fails with wrong password', async () => {
    await registerUser('faillogin@example.com');
    const res = await request(app).post('/api/auth/login').send({
      email: 'faillogin@example.com',
      password: 'WrongPassword',
    });
    expect(res.status).toBe(401);
  });

  it('POST /api/auth/refresh returns new access token', async () => {
    const regRes = await registerUser('refresh@example.com');
    const refreshToken = regRes.body.data.refreshToken;
    const res = await request(app).post('/api/auth/refresh').send({ refreshToken });
    expect(res.status).toBe(200);
    expect(res.body.data.accessToken).toBeDefined();
  });

  it('POST /api/auth/logout returns 200', async () => {
    const regRes = await registerUser('logout@example.com');
    const token = regRes.body.data.accessToken;
    const res = await request(app)
      .post('/api/auth/logout')
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
  });
});

describe('Thoughts API', () => {
  // Each test gets its own user + token + thought to avoid clearDatabase isolation issues
  async function setupUserAndThought() {
    const email = `thoughts_${Date.now()}_${Math.random().toString(36).slice(2)}@example.com`;
    const regRes = await registerUser(email);
    const token = regRes.body.data.accessToken;

    const thoughtRes = await request(app)
      .post('/api/thoughts')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'My first thought', description: 'Some content here' });

    return { token, thoughtId: thoughtRes.body.data.id };
  }

  it('POST /api/thoughts creates a thought', async () => {
    const regRes = await registerUser(`thought_create_${Date.now()}@example.com`);
    const token = regRes.body.data.accessToken;

    const res = await request(app)
      .post('/api/thoughts')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'My first thought', description: 'Some content here' });
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.id).toBeDefined();
  });

  it('GET /api/thoughts returns list', async () => {
    const { token } = await setupUserAndThought();
    const res = await request(app)
      .get('/api/thoughts')
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.data.length).toBeGreaterThan(0);
  });

  it('GET /api/thoughts/:id returns a specific thought', async () => {
    const { token, thoughtId } = await setupUserAndThought();
    const res = await request(app)
      .get(`/api/thoughts/${thoughtId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body.data.id).toBe(thoughtId);
  });

  it('PUT /api/thoughts/:id updates a thought', async () => {
    const { token, thoughtId } = await setupUserAndThought();
    const res = await request(app)
      .put(`/api/thoughts/${thoughtId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Updated title' });
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.title).toBe('Updated title');
  });

  it('DELETE /api/thoughts/:id deletes a thought', async () => {
    const { token, thoughtId } = await setupUserAndThought();
    const res = await request(app)
      .delete(`/api/thoughts/${thoughtId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(204);
  });

  it('GET /api/thoughts returns 401 without token', async () => {
    const res = await request(app).get('/api/thoughts');
    expect(res.status).toBe(401);
  });
});
