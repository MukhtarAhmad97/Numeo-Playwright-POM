const { test, expect } = require('@playwright/test');
const { ApiClient } = require('../../core/apiClient');

test.describe('SauceDemo - API Health Checks', () => {

  test('Homepage should be reachable @api', async ({ request }) => {
    const client = new ApiClient(request);
    const response = await client.healthCheck();

    expect(response.status()).toBe(200);
    const body = await response.text();
    expect(body).toContain('Swag Labs');
  });

  test('Static assets should be reachable @api', async ({ request }) => {
    const response = await request.get('/');
    expect(response.status()).toBe(200);
  });

});
