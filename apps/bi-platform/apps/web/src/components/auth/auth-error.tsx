/**
 * Auth Error Component
 * Displays authentication errors with appropriate styling
 */

'use client';

import * as React from 'react';
import { AlertCircle, XCircle, Info, CheckCircle } from 'lucide-react';

export type AuthErrorType = 'error' | 'warning' | 'info' | 'success';

interface AuthErrorProps {
  message: string;
  type?: AuthErrorType;
  onDismiss?: () => void;
}

const iconMap = {
  error: XCircle,
  warning: AlertCircle,
  info: Info,
  success: CheckCircle,
};

const styleMap = {
  error: 'border-destructive/50 bg-destructive/10 text-destructive',
  warning: 'border-yellow-500/50 bg-yellow-50 text-yellow-800',
  info: 'border-blue-500/50 bg-blue-50 text-blue-800',
  success: 'border-green-500/50 bg-green-50 text-green-800',
};

export function AuthError({ message, type = 'error', onDismiss }: AuthErrorProps) {
  const Icon = iconMap[type];

  return (
    <div className={`flex items-start gap-3 rounded-lg border p-4 ${styleMap[type]}`}>
      <Icon className="h-5 w-5 flex-shrink-0 mt-0.5" />
      <div className="flex-1">
        <p className="text-sm font-medium">{message}</p>
      </div>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="flex-shrink-0 rounded-md p-1 hover:bg-black/5 transition-colors"
          aria-label="Dismiss"
        >
          <XCircle className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

/**
 * Parse common auth errors into user-friendly messages
 */
export function parseAuthError(error: any): string {
  if (typeof error === 'string') {
    return error;
  }

  if (error?.message) {
    const message = error.message.toLowerCase();

    // Common error patterns
    if (message.includes('invalid credentials') || message.includes('incorrect password')) {
      return 'Invalid email or password. Please try again.';
    }
    if (message.includes('user not found') || message.includes('account not found')) {
      return 'No account found with this email address.';
    }
    if (message.includes('email already exists') || message.includes('already registered')) {
      return 'An account with this email already exists.';
    }
    if (message.includes('weak password') || message.includes('password too short')) {
      return 'Password is too weak. Please use at least 8 characters with a mix of letters, numbers, and symbols.';
    }
    if (message.includes('invalid token') || message.includes('token expired')) {
      return 'This link has expired or is invalid. Please request a new one.';
    }
    if (message.includes('network') || message.includes('fetch')) {
      return 'Network error. Please check your connection and try again.';
    }
    if (message.includes('timeout')) {
      return 'Request timed out. Please try again.';
    }
    if (message.includes('rate limit')) {
      return 'Too many attempts. Please wait a few minutes and try again.';
    }

    return error.message;
  }

  return 'An unexpected error occurred. Please try again.';
}

// Made with Bob
