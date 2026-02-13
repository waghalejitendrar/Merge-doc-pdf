import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const code = searchParams.get('code');
    const state = searchParams.get('state');
    const error = searchParams.get('error');
    const error_description = searchParams.get('error_description');

    // Handle OAuth errors
    if (error) {
      return NextResponse.json(
        { error, error_description },
        { status: 400 }
      );
    }

    // Validate code is present and complete
    if (!code) {
      return NextResponse.json(
        { error: 'Invalid code. Please make sure the full code was copied' },
        { status: 400 }
      );
    }

    // Validate code format (should be a non-empty string)
    if (typeof code !== 'string' || code.trim().length === 0) {
      return NextResponse.json(
        { error: 'Invalid code format' },
        { status: 400 }
      );
    }

    // TODO: Exchange the code for an access token with your OAuth provider
    // Example for a generic OAuth provider:
    // const tokenResponse = await fetch('https://oauth-provider.com/token', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    //   body: new URLSearchParams({
    //     grant_type: 'authorization_code',
    //     code,
    //     client_id: process.env.OAUTH_CLIENT_ID!,
    //     client_secret: process.env.OAUTH_CLIENT_SECRET!,
    //     redirect_uri: `${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/callback`,
    //   }),
    // });

    // For now, return success
    return NextResponse.json({
      success: true,
      code,
      state,
      message: 'Authentication code received successfully'
    });

  } catch (error) {
    console.error('Auth callback error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
