import { NextRequest, NextResponse } from 'next/server';

export type AuthResult = 
  | { success: true; apiKey: string }
  | { success: false; response: NextResponse };

export function authenticateRequest(request: NextRequest): AuthResult {
  const authHeader = request.headers.get('authorization');
  const expectedKey = process.env.CLAUDBOT_API_KEY;
  
  if (!expectedKey) {
    return {
      success: false,
      response: NextResponse.json(
        { error: 'Server not configured: CLAUDBOT_API_KEY not set' },
        { status: 500 }
      ),
    };
  }
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return {
      success: false,
      response: NextResponse.json(
        { error: 'Missing or invalid Authorization header' },
        { status: 401 }
      ),
    };
  }
  
  const apiKey = authHeader.slice(7);
  
  if (apiKey !== expectedKey) {
    return {
      success: false,
      response: NextResponse.json(
        { error: 'Invalid API key' },
        { status: 401 }
      ),
    };
  }
  
  return { success: true, apiKey };
}
