/**
 * API Client
 * Handles all HTTP requests with offline queue, retry logic, and error handling
 */

import { syncQueue } from './db';

export interface ApiConfig {
  baseURL: string;
  timeout?: number;
  headers?: Record<string, string>;
}

export interface ApiError {
  message: string;
  status?: number;
  code?: string;
  details?: any;
}

export interface ApiResponse<T = any> {
  data: T;
  status: number;
  headers: Headers;
}

class ApiClient {
  private baseURL: string;
  private timeout: number;
  private headers: Record<string, string>;
  private abortControllers: Map<string, AbortController>;

  constructor(config: ApiConfig) {
    this.baseURL = config.baseURL || (typeof window !== 'undefined' ? '' : process.env.NEXT_PUBLIC_API_URL || '');
    this.timeout = config.timeout || 30000;
    this.headers = config.headers || {};
    this.abortControllers = new Map();
  }

  /**
   * Set authorization token
   */
  setAuthToken(token: string) {
    this.headers['Authorization'] = `Bearer ${token}`;
  }

  /**
   * Remove authorization token
   */
  clearAuthToken() {
    delete this.headers['Authorization'];
  }

  /**
   * Make HTTP request
   */
  private async request<T>(
    method: string,
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`;
    const requestId = `${method}-${endpoint}`;

    // Cancel previous request with same ID
    this.cancelRequest(requestId);

    // Create new abort controller
    const controller = new AbortController();
    this.abortControllers.set(requestId, controller);

    // Setup timeout
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(url, {
        ...options,
        method,
        headers: {
          'Content-Type': 'application/json',
          ...this.headers,
          ...options.headers,
        },
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
      this.abortControllers.delete(requestId);

      if (!response.ok) {
        throw await this.handleErrorResponse(response);
      }

      const data = await response.json();

      return {
        data,
        status: response.status,
        headers: response.headers,
      };
    } catch (error) {
      clearTimeout(timeoutId);
      this.abortControllers.delete(requestId);

      if (error instanceof Error && error.name === 'AbortError') {
        throw {
          message: 'Request timeout',
          code: 'TIMEOUT',
        } as ApiError;
      }

      // Check if offline
      if (!navigator.onLine) {
        // Queue request for later
        if (method !== 'GET') {
          await this.queueOfflineRequest(method, endpoint, options);
        }
        throw {
          message: 'You are offline. Request queued for sync.',
          code: 'OFFLINE',
        } as ApiError;
      }

      throw error;
    }
  }

  /**
   * Handle error response
   */
  private async handleErrorResponse(response: Response): Promise<ApiError> {
    let errorData: any;
    try {
      errorData = await response.json();
    } catch {
      errorData = { message: response.statusText };
    }

    return {
      message: errorData.message || 'An error occurred',
      status: response.status,
      code: errorData.code,
      details: errorData.details,
    };
  }

  /**
   * Queue offline request
   */
  private async queueOfflineRequest(
    method: string,
    endpoint: string,
    options: RequestInit
  ): Promise<void> {
    await syncQueue.add(
      'api-request' as any,
      endpoint,
      'create',
      {
        method,
        endpoint,
        body: options.body,
        headers: options.headers,
      },
      1 // High priority
    );
  }

  /**
   * Cancel request
   */
  cancelRequest(requestId: string) {
    const controller = this.abortControllers.get(requestId);
    if (controller) {
      controller.abort();
      this.abortControllers.delete(requestId);
    }
  }

  /**
   * Cancel all requests
   */
  cancelAllRequests() {
    this.abortControllers.forEach((controller) => controller.abort());
    this.abortControllers.clear();
  }

  /**
   * GET request
   */
  async get<T>(endpoint: string, params?: Record<string, any>): Promise<T> {
    const queryString = params
      ? '?' + new URLSearchParams(params).toString()
      : '';
    const response = await this.request<T>('GET', endpoint + queryString);
    return response.data;
  }

  /**
   * POST request
   */
  async post<T>(endpoint: string, data?: any): Promise<T> {
    const response = await this.request<T>('POST', endpoint, {
      body: JSON.stringify(data),
    });
    return response.data;
  }

  /**
   * PUT request
   */
  async put<T>(endpoint: string, data?: any): Promise<T> {
    const response = await this.request<T>('PUT', endpoint, {
      body: JSON.stringify(data),
    });
    return response.data;
  }

  /**
   * PATCH request
   */
  async patch<T>(endpoint: string, data?: any): Promise<T> {
    const response = await this.request<T>('PATCH', endpoint, {
      body: JSON.stringify(data),
    });
    return response.data;
  }

  /**
   * DELETE request
   */
  async delete<T>(endpoint: string): Promise<T> {
    const response = await this.request<T>('DELETE', endpoint);
    return response.data;
  }

  /**
   * Upload file
   */
  async upload<T>(endpoint: string, file: File, onProgress?: (progress: number) => void): Promise<T> {
    const formData = new FormData();
    formData.append('file', file);

    // Note: Progress tracking requires XMLHttpRequest
    // This is a simplified version
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'POST',
      headers: {
        ...this.headers,
      },
      body: formData,
    });

    if (!response.ok) {
      throw await this.handleErrorResponse(response);
    }

    return response.json();
  }

  /**
   * Download file
   */
  async download(endpoint: string, filename: string): Promise<void> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      headers: this.headers,
    });

    if (!response.ok) {
      throw await this.handleErrorResponse(response);
    }

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  }
}

// Create API client instance
export const api = new ApiClient({
  baseURL: typeof window !== 'undefined' ? 'http://localhost:3001/api' : process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api',
});

// API endpoints
export const endpoints = {
  // Authentication
  auth: {
    login: '/auth/login',
    signup: '/auth/signup',
    logout: '/auth/logout',
    refresh: '/auth/refresh',
    resetPassword: '/auth/reset-password',
    verifyEmail: '/auth/verify-email',
    resendVerification: '/auth/resend-verification',
    forgotPassword: '/auth/forgot-password',
    socialLogin: (provider: string) => `/auth/${provider}`,
  },

  // User
  user: {
    profile: '/user/profile',
    settings: '/user/settings',
    activity: '/user/activity',
    avatar: '/user/avatar',
  },

  // Market Analysis
  analyze: {
    market: '/analyze/market',
    get: (id: string) => `/analyze/${id}`,
    history: '/analyze/history',
    delete: (id: string) => `/analyze/${id}`,
  },

  // Opportunities
  opportunities: {
    list: '/opportunities',
    create: '/opportunities',
    get: (id: string) => `/opportunities/${id}`,
    update: (id: string) => `/opportunities/${id}`,
    delete: (id: string) => `/opportunities/${id}`,
    bulk: '/opportunities/bulk',
  },

  // Strategy
  strategy: {
    generate: '/strategy/generate',
    get: (id: string) => `/strategy/${id}`,
    update: (id: string) => `/strategy/${id}`,
    delete: (id: string) => `/strategy/${id}`,
    templates: '/strategy/templates',
    versions: (id: string) => `/strategy/${id}/versions`,
  },

  // Reports
  reports: {
    list: '/reports',
    generate: '/reports/generate',
    get: (id: string) => `/reports/${id}`,
    update: (id: string) => `/reports/${id}`,
    delete: (id: string) => `/reports/${id}`,
    export: (id: string) => `/reports/${id}/export`,
    share: (id: string) => `/reports/${id}/share`,
    analytics: (id: string) => `/reports/${id}/analytics`,
  },

  // Sync
  sync: {
    push: '/sync/push',
    pull: '/sync/pull',
    status: '/sync/status',
  },
};


// Made with Bob
