/**
 * Auth Layout
 * Layout for authentication pages (login, signup, etc.)
 */

import * as React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Authentication | Business Intelligence Platform',
  description: 'Sign in or create an account to access the Business Intelligence Platform',
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      {children}
    </div>
  );
}

// Made with Bob
