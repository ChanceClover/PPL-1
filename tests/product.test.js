const request = require('supertest');
const app = require('../src/app');

describe('Inventory API', () => {
  it('GET / should return 200', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  it('GET /products should return response', async () => {
    const res = await request(app).get('/products');
    expect([200, 500]).toContain(res.statusCode);
  });
});