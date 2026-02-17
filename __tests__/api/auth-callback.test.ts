/**
 * @jest-environment node
 */
import { GET } from '@/app/api/auth/callback/route';
import { NextRequest } from 'next/server';

function createRequest(params: Record<string, string>): NextRequest {
  const url = new URL('http://localhost:3000/api/auth/callback');
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }
  return new NextRequest(url);
}

describe('OAuth Callback Route', () => {
  it('returns success when valid code is provided', async () => {
    const request = createRequest({ code: 'valid_auth_code_123', state: 'test_state' });
    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.success).toBe(true);
    expect(data.code).toBe('valid_auth_code_123');
    expect(data.state).toBe('test_state');
    expect(data.message).toBe('Authentication code received successfully');
  });

  it('returns 400 when code is missing', async () => {
    const request = createRequest({ state: 'test_state' });
    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toContain('Invalid code');
  });

  it('returns 400 when OAuth error param is present', async () => {
    const request = createRequest({
      error: 'access_denied',
      error_description: 'User denied access',
    });
    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toBe('access_denied');
    expect(data.error_description).toBe('User denied access');
  });
});
