const request = require('supertest');
const app = require('../src/app');

describe('Inventory API', () => {
  it('GET / should return 200', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });
});