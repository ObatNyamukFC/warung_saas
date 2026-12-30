/**
 * Form Validations with Zod
 * Centralized validation schemas for all forms
 */

import { z } from 'zod';

// ============================================================================
// Authentication Schemas
// ============================================================================

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
  rememberMe: z.boolean().optional(),
});

export const signupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[!@#$%^&*(),.?":{}|<>]/, 'Password must contain at least one special character'),
  confirmPassword: z.string(),
  acceptTerms: z.boolean().refine((val) => val === true, {
    message: 'You must accept the terms and conditions',
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

export const forgotPasswordSchema = z.object({
  email: z.string().email('Invalid email address'),
});

export const resetPasswordSchema = z.object({
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[!@#$%^&*(),.?":{}|<>]/, 'Password must contain at least one special character'),
  confirmPassword: z.string(),
  token: z.string().min(1, 'Reset token is required'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[!@#$%^&*(),.?":{}|<>]/, 'Password must contain at least one special character'),
  confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

// ============================================================================
// User Profile Schemas
// ============================================================================

export const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  bio: z.string().max(500, 'Bio must be less than 500 characters').optional(),
  company: z.string().optional(),
  website: z.string().url('Invalid URL').optional().or(z.literal('')),
  location: z.string().optional(),
});

export const avatarSchema = z.object({
  file: z.instanceof(File).refine((file) => file.size <= 5000000, {
    message: 'File size must be less than 5MB',
  }).refine((file) => ['image/jpeg', 'image/png', 'image/webp'].includes(file.type), {
    message: 'File must be a JPEG, PNG, or WebP image',
  }),
});

// ============================================================================
// Market Analysis Schemas
// ============================================================================

export const marketAnalysisSchema = z.object({
  location: z.object({
    lat: z.number().min(-90).max(90),
    lng: z.number().min(-180).max(180),
    address: z.string().min(1, 'Address is required'),
  }),
  radius: z.number().min(100).max(50000).default(5000),
  businessType: z.enum(['retail', 'food', 'service', 'entertainment', 'other']).optional(),
  targetAudience: z.array(z.string()).optional(),
  budget: z.object({
    min: z.number().min(0),
    max: z.number().min(0),
  }).optional(),
});

export const quickAnalysisSchema = z.object({
  address: z.string().min(1, 'Address is required'),
});

// ============================================================================
// Opportunity Schemas
// ============================================================================

export const opportunitySchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  businessType: z.enum(['cyclical', 'evergreen']),
  category: z.string().min(1, 'Category is required'),
  location: z.object({
    lat: z.number(),
    lng: z.number(),
    address: z.string(),
  }),
  investment: z.object({
    min: z.number().min(0),
    max: z.number().min(0),
  }),
  expectedRevenue: z.object({
    monthly: z.number().min(0),
    yearly: z.number().min(0),
  }).optional(),
  timeline: z.object({
    start: z.string(),
    end: z.string().optional(),
  }).optional(),
  tags: z.array(z.string()).optional(),
  status: z.enum(['draft', 'active', 'archived']).default('draft'),
});

export const opportunityFilterSchema = z.object({
  businessType: z.enum(['cyclical', 'evergreen', 'all']).optional(),
  category: z.string().optional(),
  minInvestment: z.number().min(0).optional(),
  maxInvestment: z.number().min(0).optional(),
  location: z.string().optional(),
  status: z.enum(['draft', 'active', 'archived', 'all']).optional(),
  sortBy: z.enum(['created', 'investment', 'revenue', 'score']).optional(),
  sortOrder: z.enum(['asc', 'desc']).optional(),
});

// ============================================================================
// Strategy Schemas
// ============================================================================

export const strategySchema = z.object({
  opportunityId: z.string().min(1, 'Opportunity is required'),
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  goals: z.array(z.object({
    title: z.string(),
    description: z.string(),
    deadline: z.string(),
    priority: z.enum(['low', 'medium', 'high']),
  })).min(1, 'At least one goal is required'),
  swot: z.object({
    strengths: z.array(z.string()),
    weaknesses: z.array(z.string()),
    opportunities: z.array(z.string()),
    threats: z.array(z.string()),
  }).optional(),
  timeline: z.array(z.object({
    phase: z.string(),
    duration: z.number(),
    tasks: z.array(z.string()),
  })).optional(),
  budget: z.object({
    total: z.number().min(0),
    breakdown: z.array(z.object({
      category: z.string(),
      amount: z.number().min(0),
      description: z.string().optional(),
    })),
  }).optional(),
  risks: z.array(z.object({
    title: z.string(),
    description: z.string(),
    severity: z.enum(['low', 'medium', 'high']),
    mitigation: z.string(),
  })).optional(),
});

export const strategyTemplateSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  category: z.string().min(1, 'Category is required'),
  content: z.object({
    goals: z.array(z.object({
      title: z.string(),
      description: z.string(),
    })),
    phases: z.array(z.object({
      name: z.string(),
      duration: z.number(),
      tasks: z.array(z.string()),
    })),
  }),
});

// ============================================================================
// Report Schemas
// ============================================================================

export const reportSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().optional(),
  type: z.enum(['market-analysis', 'opportunity', 'strategy', 'custom']),
  sections: z.array(z.object({
    type: z.enum(['text', 'chart', 'table', 'map', 'image']),
    title: z.string(),
    content: z.any(),
    order: z.number(),
  })),
  filters: z.object({
    dateRange: z.object({
      start: z.string(),
      end: z.string(),
    }).optional(),
    locations: z.array(z.string()).optional(),
    categories: z.array(z.string()).optional(),
  }).optional(),
  format: z.enum(['pdf', 'excel', 'word', 'html']).default('pdf'),
  schedule: z.object({
    enabled: z.boolean(),
    frequency: z.enum(['daily', 'weekly', 'monthly']),
    recipients: z.array(z.string().email()),
  }).optional(),
});

export const reportFilterSchema = z.object({
  type: z.enum(['market-analysis', 'opportunity', 'strategy', 'custom', 'all']).optional(),
  dateRange: z.object({
    start: z.string(),
    end: z.string(),
  }).optional(),
  search: z.string().optional(),
  sortBy: z.enum(['created', 'updated', 'title']).optional(),
  sortOrder: z.enum(['asc', 'desc']).optional(),
});

// ============================================================================
// Settings Schemas
// ============================================================================

export const generalSettingsSchema = z.object({
  language: z.enum(['en', 'id', 'es', 'fr', 'de']),
  timezone: z.string(),
  dateFormat: z.enum(['MM/DD/YYYY', 'DD/MM/YYYY', 'YYYY-MM-DD']),
  currency: z.string(),
  theme: z.enum(['light', 'dark', 'auto']),
});

export const notificationSettingsSchema = z.object({
  email: z.object({
    enabled: z.boolean(),
    marketUpdates: z.boolean(),
    opportunityAlerts: z.boolean(),
    strategyReminders: z.boolean(),
    reportReady: z.boolean(),
  }),
  push: z.object({
    enabled: z.boolean(),
    marketUpdates: z.boolean(),
    opportunityAlerts: z.boolean(),
    strategyReminders: z.boolean(),
  }),
  inApp: z.object({
    enabled: z.boolean(),
    sound: z.boolean(),
  }),
});

export const privacySettingsSchema = z.object({
  profileVisibility: z.enum(['public', 'private', 'connections']),
  showEmail: z.boolean(),
  showLocation: z.boolean(),
  allowAnalytics: z.boolean(),
  allowMarketing: z.boolean(),
});

export const syncSettingsSchema = z.object({
  autoSync: z.boolean(),
  syncInterval: z.number().min(5).max(60),
  syncOnWifi: z.boolean(),
  conflictResolution: z.enum(['server', 'client', 'manual']),
});

// ============================================================================
// Export Types
// ============================================================================

export type LoginInput = z.infer<typeof loginSchema>;
export type SignupInput = z.infer<typeof signupSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
export type ProfileInput = z.infer<typeof profileSchema>;
export type MarketAnalysisInput = z.infer<typeof marketAnalysisSchema>;
export type OpportunityInput = z.infer<typeof opportunitySchema>;
export type OpportunityFilterInput = z.infer<typeof opportunityFilterSchema>;
export type StrategyInput = z.infer<typeof strategySchema>;
export type ReportInput = z.infer<typeof reportSchema>;
export type GeneralSettingsInput = z.infer<typeof generalSettingsSchema>;
export type NotificationSettingsInput = z.infer<typeof notificationSettingsSchema>;
export type PrivacySettingsInput = z.infer<typeof privacySettingsSchema>;
export type SyncSettingsInput = z.infer<typeof syncSettingsSchema>;

// Made with Bob
