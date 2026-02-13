/**
 * OAuth utility functions for handling authentication
 */

export interface OAuthConfig {
  clientId: string;
  clientSecret: string;
  redirectUri: string;
  authorizeUrl: string;
  tokenUrl: string;
  userInfoUrl: string;
}

/**
 * Generate OAuth authorization URL
 * Ensures the redirect_uri is properly encoded to avoid truncation issues
 */
export function generateAuthorizationUrl(
  config: OAuthConfig,
  state: string,
  scope: string[] = []
): string {
  const params = new URLSearchParams({
    client_id: config.clientId,
    redirect_uri: config.redirectUri,
    response_type: 'code',
    state,
    scope: scope.join(' '),
  });

  return `${config.authorizeUrl}?${params.toString()}`;
}

/**
 * Exchange authorization code for access token
 * Validates that the code is complete and properly formatted
 */
export async function exchangeCodeForToken(
  code: string,
  config: OAuthConfig
): Promise<{ access_token: string; token_type: string; expires_in?: number }> {
  // Validate code
  if (!code || typeof code !== 'string' || code.trim().length === 0) {
    throw new Error('Invalid code. Please make sure the full code was copied');
  }

  // Check for common truncation patterns
  if (code.length < 10) {
    throw new Error('Code appears to be truncated. Please ensure the full code was copied.');
  }

  const response = await fetch(config.tokenUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Accept: 'application/json',
    },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      client_id: config.clientId,
      client_secret: config.clientSecret,
      redirect_uri: config.redirectUri,
    }).toString(),
  });

  if (!response.ok) {
    const error = await response.json();
    console.error('Token exchange error:', error);
    throw new Error(error.error_description || 'Failed to exchange authorization code for token');
  }

  return response.json();
}

/**
 * Get user information from OAuth provider
 */
export async function getUserInfo(
  accessToken: string,
  config: OAuthConfig
): Promise<Record<string, unknown>> {
  const response = await fetch(config.userInfoUrl, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch user information');
  }

  return response.json();
}
