/**
 * Mock Authentication API - Logout Endpoint
 */

import { NextResponse } from 'next/server';

export async function POST() {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));

    // In a real API, you would invalidate the token here
    // For mock, we just return success
    return NextResponse.json({ message: 'Logged out successfully' });
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Made with Bob

