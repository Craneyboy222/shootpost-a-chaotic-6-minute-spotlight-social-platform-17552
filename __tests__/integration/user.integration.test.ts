import request from 'supertest';
import app from '../src/app';

describe('User Integration Tests', () => {
  test('GET /api/users/:id should return user profile', async () => {
    const response = await request(app).get('/api/users/12345');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('username');
  });

  test('POST /api/users/:id/friends should add a friend', async () => {
    const response = await request(app)
      .post('/api/users/12345/friends')
      .send({ friendId: '67890' });
    expect(response.status).toBe(200);
  });
});