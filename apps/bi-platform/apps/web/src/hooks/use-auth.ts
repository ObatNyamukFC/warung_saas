/**
 * useAuth Hook
 * Manages authentication state and operations
 */

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { api, endpoints } from '@/lib/api';
import {
  setTokens,
  clearTokens,
  getAccessToken,
  getRefreshToken,
  isAuthenticated,
  getUserFromToken,
  type User,
  type AuthTokens,
} from '@/lib/auth';
import { useAuthStore } from '@/store/auth-store';

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface SignupData {
  name: string;
  email: string;
  password: string;
}

export interface UseAuthReturn {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  signup: (data: SignupData) => Promise<void>;
  logout: () => Promise<void>;
  refreshToken: () => Promise<void>;
  updateUser: (user: Partial<User>) => void;
  verifyEmail: (token: string) => Promise<void>;
  resendVerificationEmail: (email: string) => Promise<void>;
  forgotPassword: (email: string) => Promise<void>;
  resetPassword: (token: string, password: string) => Promise<void>;
}

export function useAuth(): UseAuthReturn {
  const router = useRouter();
  const { user, setUser, clearUser } = useAuthStore();
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Initialize auth state
   */
  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = getAccessToken();
        if (token && isAuthenticated()) {
          const userData = getUserFromToken(token);
          if (userData) {
            setUser(userData);
            api.setAuthToken(token);
          }
        }
      } catch (error) {
        console.error('Failed to initialize auth:', error);
        clearTokens();
        clearUser();
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, [setUser, clearUser]);

  /**
   * Login user
   */
  const login = useCallback(async (credentials: LoginCredentials) => {
    try {
      setIsLoading(true);
      
      const response = await api.post<{
        user: User;
        tokens: AuthTokens;
      }>(endpoints.auth.login, credentials);

      setTokens(response.tokens);
      setUser(response.user);
      api.setAuthToken(response.tokens.accessToken);
      
      // Set cookie for middleware authentication
      document.cookie = `bip_access_token=${response.tokens.accessToken}; path=/; max-age=${response.tokens.expiresIn}`;

      router.push('/dashboard');
    } catch (error: any) {
      throw new Error(error.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  }, [router, setUser]);

  /**
   * Signup user
   */
  const signup = useCallback(async (data: SignupData) => {
    try {
      setIsLoading(true);
      const response = await api.post<{
        user: User;
        tokens: AuthTokens;
      }>(endpoints.auth.signup, data);

      setTokens(response.tokens);
      setUser(response.user);
      api.setAuthToken(response.tokens.accessToken);

      router.push('/dashboard');
    } catch (error: any) {
      throw new Error(error.message || 'Signup failed');
    } finally {
      setIsLoading(false);
    }
  }, [router, setUser]);

  /**
   * Logout user
   */
  const logout = useCallback(async () => {
    try {
      await api.post(endpoints.auth.logout);
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      clearTokens();
      clearUser();
      api.clearAuthToken();
      
      // Clear cookie
      document.cookie = 'bip_access_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
      
      router.push('/login');
    }
  }, [router, clearUser]);

  /**
   * Refresh access token
   */
  const refreshToken = useCallback(async () => {
    try {
      const refresh = getRefreshToken();
      if (!refresh) {
        throw new Error('No refresh token');
      }

      const response = await api.post<{
        tokens: AuthTokens;
      }>(endpoints.auth.refresh, { refreshToken: refresh });

      setTokens(response.tokens);
      api.setAuthToken(response.tokens.accessToken);

      const userData = getUserFromToken(response.tokens.accessToken);
      if (userData) {
        setUser(userData);
      }
    } catch (error) {
      console.error('Token refresh failed:', error);
      await logout();
    }
  }, [logout, setUser]);

  /**
   * Update user data
   */
  const updateUser = useCallback((userData: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...userData });
    }
  }, [user, setUser]);

  /**
   * Verify email with token
   */
  const verifyEmail = useCallback(async (token: string) => {
    try {
      await api.post(endpoints.auth.verifyEmail, { token });
    } catch (error: any) {
      throw new Error(error.message || 'Email verification failed');
    }
  }, []);

  /**
   * Resend verification email
   */
  const resendVerificationEmail = useCallback(async (email: string) => {
    try {
      await api.post(endpoints.auth.resendVerification, { email });
    } catch (error: any) {
      throw new Error(error.message || 'Failed to resend verification email');
    }
  }, []);

  /**
   * Request password reset
   */
  const forgotPassword = useCallback(async (email: string) => {
    try {
      await api.post(endpoints.auth.forgotPassword, { email });
    } catch (error: any) {
      throw new Error(error.message || 'Failed to send reset email');
    }
  }, []);

  /**
   * Reset password with token
   */
  const resetPassword = useCallback(async (token: string, password: string) => {
    try {
      await api.post(endpoints.auth.resetPassword, { token, password });
    } catch (error: any) {
      throw new Error(error.message || 'Password reset failed');
    }
  }, []);

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    signup,
    logout,
    refreshToken,
    updateUser,
    verifyEmail,
    resendVerificationEmail,
    forgotPassword,
    resetPassword,
  };
}

// Made with Bob
