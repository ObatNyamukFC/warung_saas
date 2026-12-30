/**
 * Mock Authentication API - Login Endpoint
 * Demo credentials for testing without real backend
 */

import { NextRequest, NextResponse } from 'next/server';

// Demo user accounts
const DEMO_USERS = [
  {
    id: '1',
    email: 'demo@business.com',
    password: 'demo123',
    name: 'Demo User',
    role: 'user',
    avatar: undefined,
  },
  {
    id: '2',
    email: 'admin@business.com',
    password: 'admin123',
    name: 'Admin User',
    role: 'admin',
    avatar: undefined,
  },
];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Find user
    const user = DEMO_USERS.find(
      u => u.email === email && u.password === password
    );

    if (!user) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // Generate mock tokens
    const accessToken = `mock-access-token-${user.id}-${Date.now()}`;
    const refreshToken = `mock-refresh-token-${user.id}-${Date.now()}`;

    // Return user data without password
    const { password: _, ...userWithoutPassword } = user;

    return NextResponse.json({
      user: userWithoutPassword,
      tokens: {
        accessToken,
        refreshToken,
        expiresIn: 3600, // 1 hour
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Made with Bob
