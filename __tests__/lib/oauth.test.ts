import {
  generateAuthorizationUrl,
  exchangeCodeForToken,
  getUserInfo,
  OAuthConfig,
} from '@/lib/oauth';

const mockConfig: OAuthConfig = {
  clientId: 'test-client-id',
  clientSecret: 'test-client-secret',
  redirectUri: 'http://localhost:3000/api/auth/callback',
  authorizeUrl: 'https://oauth.example.com/authorize',
  tokenUrl: 'https://oauth.example.com/token',
  userInfoUrl: 'https://oauth.example.com/userinfo',
};

describe('generateAuthorizationUrl', () => {
  it('returns a properly formatted URL with all params', () => {
    const url = generateAuthorizationUrl(mockConfig, 'test-state', ['openid', 'profile']);

    expect(url).toContain('https://oauth.example.com/authorize?');
    expect(url).toContain('client_id=test-client-id');
    expect(url).toContain('redirect_uri=');
    expect(url).toContain('response_type=code');
    expect(url).toContain('state=test-state');
    expect(url).toContain('scope=openid+profile');
  });

  it('handles empty scope array', () => {
    const url = generateAuthorizationUrl(mockConfig, 'test-state', []);
    expect(url).toContain('scope=');
    expect(url).toContain('state=test-state');
  });
});

describe('exchangeCodeForToken', () => {
  beforeEach(() => {
    jest.restoreAllMocks();
  });

  it('throws on empty code', async () => {
    await expect(exchangeCodeForToken('', mockConfig)).rejects.toThrow(
      'Invalid code. Please make sure the full code was copied'
    );
  });

  it('throws on truncated code (less than 10 chars)', async () => {
    await expect(exchangeCodeForToken('short', mockConfig)).rejects.toThrow(
      'Code appears to be truncated'
    );
  });

  it('exchanges valid code for token', async () => {
    const mockResponse = {
      access_token: 'test-access-token',
      token_type: 'Bearer',
      expires_in: 3600,
    };

    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockResponse),
      })
    ) as jest.Mock;

    const result = await exchangeCodeForToken('valid_authorization_code_12345', mockConfig);
    expect(result.access_token).toBe('test-access-token');
    expect(result.token_type).toBe('Bearer');
    expect(global.fetch).toHaveBeenCalledWith(
      mockConfig.tokenUrl,
      expect.objectContaining({ method: 'POST' })
    );
  });

  it('throws on failed token exchange', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: false,
        json: () => Promise.resolve({ error_description: 'Invalid grant' }),
      })
    ) as jest.Mock;

    await expect(
      exchangeCodeForToken('valid_authorization_code_12345', mockConfig)
    ).rejects.toThrow('Invalid grant');
  });
});

describe('getUserInfo', () => {
  beforeEach(() => {
    jest.restoreAllMocks();
  });

  it('fetches user info with bearer token', async () => {
    const mockUser = { sub: '123', name: 'Test User', email: 'test@example.com' };

    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockUser),
      })
    ) as jest.Mock;

    const result = await getUserInfo('test-access-token', mockConfig);
    expect(result).toEqual(mockUser);
    expect(global.fetch).toHaveBeenCalledWith(
      mockConfig.userInfoUrl,
      expect.objectContaining({
        headers: { Authorization: 'Bearer test-access-token' },
      })
    );
  });

  it('throws on failed user info fetch', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: false,
        json: () => Promise.resolve({}),
      })
    ) as jest.Mock;

    await expect(getUserInfo('bad-token', mockConfig)).rejects.toThrow(
      'Failed to fetch user information'
    );
  });
});
