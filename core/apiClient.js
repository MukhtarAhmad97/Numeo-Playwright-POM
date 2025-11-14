/**
 * Simple API client wrapper using Playwright's request context.
 */
class ApiClient {
  /**
   * @param {import('@playwright/test').APIRequestContext} request
   */
  constructor(request) {
    this.request = request;
  }

  async get(path) {
    const response = await this.request.get(path);
    return response;
  }

  async healthCheck() {
    // Basic example: hit the root page to ensure it is reachable.
    return this.get('/');
  }
}

module.exports = { ApiClient };
