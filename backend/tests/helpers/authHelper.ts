import request from 'supertest';
import app from '../../src/app';

/**
 * TestAgent is a wrapper around supertest to manage authenticated sessions (JWT tokens)
 * and automatically decorate outgoing HTTP requests with the Authorization header.
 */
export class TestAgent {
  private accessToken: string | null = null;
  private refreshToken: string | null = null;
  private userId: string | null = null;

  /**
   * Performs a login request to obtain access and refresh tokens.
   */
  async login(email: string, password = 'Password123!'): Promise<void> {
    const response = await request(app)
      .post('/api/v1/auth/login')
      .send({ email, password });

    if (response.status === 200 && response.body.success) {
      this.accessToken = response.body.data.accessToken;
      this.refreshToken = response.body.data.refreshToken;
      this.userId = response.body.data.user.id;
    } else {
      throw new Error(`TestAgent Login failed: ${response.body.message || response.text}`);
    }
  }

  /**
   * Clears current authentication tokens (simulates logout or guest user).
   */
  logout(): void {
    this.accessToken = null;
    this.refreshToken = null;
    this.userId = null;
  }

  /**
   * Manually sets the access token (useful for testing invalid/expired scenarios).
   */
  setAccessToken(token: string | null): void {
    this.accessToken = token;
  }

  getAccessToken(): string | null {
    return this.accessToken;
  }

  getRefreshToken(): string | null {
    return this.refreshToken;
  }

  getUserId(): string | null {
    return this.userId;
  }

  // --- HTTP Method Wrappers ---

  get(url: string): request.Test {
    const req = request(app).get(url);
    return this.authenticate(req);
  }

  post(url: string): request.Test {
    const req = request(app).post(url);
    return this.authenticate(req);
  }

  put(url: string): request.Test {
    const req = request(app).put(url);
    return this.authenticate(req);
  }

  patch(url: string): request.Test {
    const req = request(app).patch(url);
    return this.authenticate(req);
  }

  delete(url: string): request.Test {
    const req = request(app).delete(url);
    return this.authenticate(req);
  }

  /**
   * Decorates requests with authorization token if present.
   */
  private authenticate(req: request.Test): request.Test {
    if (this.accessToken) {
      return req.set('Authorization', `Bearer ${this.accessToken}`);
    }
    return req;
  }
}
