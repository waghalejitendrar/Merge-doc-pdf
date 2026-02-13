'use client';

import { useState } from 'react';
import { generateAuthorizationUrl } from '@/lib/oauth';

export default function UserLoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleOAuthLogin = async (provider: string) => {
    try {
      setIsLoading(true);
      setError(null);

      // Generate state for CSRF protection
      const state = Math.random().toString(36).substring(7);
      sessionStorage.setItem('oauth_state', state);

      // TODO: Replace with your actual OAuth provider configuration
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
      const authUrl = new URL('/api/auth/callback', baseUrl);
      
      // For demonstration: redirect to OAuth provider
      // Replace this with actual OAuth provider URL
      const params = new URLSearchParams({
        client_id: process.env.NEXT_PUBLIC_OAUTH_CLIENT_ID || '',
        redirect_uri: `${baseUrl}/api/auth/callback`,
        response_type: 'code',
        state,
        scope: 'openid profile email',
      });

      window.location.href = `${process.env.NEXT_PUBLIC_OAUTH_AUTH_URL || ''}?${params.toString()}`;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed');
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-gray-100">
      <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-6 text-center">User Login</h1>
        
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        <p className="text-gray-600 mb-6 text-center">
          Please sign in with your OAuth provider
        </p>

        <button
          onClick={() => handleOAuthLogin('google')}
          disabled={isLoading}
          className="w-full py-2 px-4 mb-4 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {isLoading ? 'Signing in...' : 'Sign in with OAuth Provider'}
        </button>

        <p className="text-xs text-gray-500 text-center mt-4">
          Make sure to copy the full authorization code from your OAuth provider.
          A truncated code will cause authentication to fail.
        </p>
      </div>
    </div>
  );
}
