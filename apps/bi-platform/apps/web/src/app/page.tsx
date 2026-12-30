/**
 * Home Page
 * Redirects to dashboard or login based on auth status
 */

import { redirect } from 'next/navigation';

export default function HomePage() {
  // This will be handled by middleware
  // Authenticated users will be redirected to /dashboard
  // Unauthenticated users will be redirected to /login
  redirect('/dashboard');
}

// Made with Bob
