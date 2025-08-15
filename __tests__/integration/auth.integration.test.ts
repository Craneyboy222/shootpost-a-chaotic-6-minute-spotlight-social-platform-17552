import request from 'supertest';
import app from '../src/app';

describe('Authentication Integration Tests', () => {
  test('POST /api/login should authenticate user and return token', async () => {
    const response = await request(app)
      .post('/api/login')
      .send({ username: 'testuser', password: 'correctpassword' });
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('token');
  });
});