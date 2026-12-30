/**
 * Validation schemas using Zod
 * Based on system design types
 */

import { z } from 'zod';

// ============================================================================
// Geographic Validation
// ============================================================================

export const CoordinatesSchema = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  accuracy: z.number().optional(),
});

export const AddressSchema = z.object({
  street: z.string().optional(),
  city: z.string().min(1),
  state: z.string().min(1),
  country: z.string().min(1),
  postalCode: z.string().min(1),
  formattedAddress: z.string().min(1),
});

export const GeoBoundsSchema = z.object({
  northeast: CoordinatesSchema,
  southwest: CoordinatesSchema,
});

// ============================================================================
// User Validation
// ============================================================================

export const UserProfileSchema = z.object({
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  phone: z.string().optional(),
  avatar: z.string().url().optional(),
  bio: z.string().max(500).optional(),
});

export const NotificationPreferencesSchema = z.object({
  email: z.boolean(),
  push: z.boolean(),
  sms: z.boolean(),
  marketingEmails: z.boolean(),
  productUpdates: z.boolean(),
  weeklyDigest: z.boolean(),
});

export const PrivacySettingsSchema = z.object({
  shareLocation: z.boolean(),
  shareAnalytics: z.boolean(),
  publicProfile: z.boolean(),
  allowDataCollection: z.boolean(),
});

export const UserPreferencesSchema = z.object({
  language: z.string().min(2).max(5),
  currency: z.string().length(3),
  timezone: z.string(),
  notifications: NotificationPreferencesSchema,
  privacy: PrivacySettingsSchema,
});

// ============================================================================
// Business Validation
// ============================================================================

export const ServiceAreaSchema = z.object({
  type: z.enum(['radius', 'polygon', 'postal_codes']),
  radius: z.number().positive().optional(),
  polygon: z.array(CoordinatesSchema).optional(),
  postalCodes: z.array(z.string()).optional(),
});

export const TargetMarketSchema = z.object({
  segments: z.array(z.string()),
  demographics: z.array(z.string()),
  size: z.number().nonnegative(),
  description: z.string(),
});

export const BusinessMetricsSchema = z.object({
  revenue: z.array(z.number()),
  customers: z.array(z.number()),
  transactions: z.array(z.number()),
  averageOrderValue: z.number().nonnegative(),
  customerAcquisitionCost: z.number().nonnegative(),
  customerLifetimeValue: z.number().nonnegative(),
  churnRate: z.number().min(0).max(1),
  growthRate: z.number(),
});

// ============================================================================
// Analysis Validation
// ============================================================================

export const AnalysisParametersSchema = z.object({
  businessType: z.string().optional(),
  radius: z.number().positive().optional(),
  investment: z.number().positive().optional(),
  targetRevenue: z.number().positive().optional(),
  timeframe: z.number().positive().optional(),
});

export const OpportunitySchema = z.object({
  id: z.string().uuid(),
  type: z.string(),
  description: z.string(),
  score: z.number().min(0).max(100),
  potential: z.enum(['high', 'medium', 'low']),
  timeframe: z.enum(['immediate', 'short-term', 'medium-term', 'long-term']),
  requirements: z.array(z.string()),
  expectedReturn: z.number(),
});

export const RiskSchema = z.object({
  id: z.string().uuid(),
  type: z.string(),
  description: z.string(),
  probability: z.number().min(0).max(100),
  impact: z.number().min(0).max(100),
  severity: z.enum(['low', 'medium', 'high', 'critical']),
  mitigation: z.array(z.string()),
  contingency: z.array(z.string()),
});

export const RecommendationSchema = z.object({
  type: z.enum(['strategic', 'operational', 'financial', 'marketing']),
  priority: z.enum(['high', 'medium', 'low']),
  recommendation: z.string(),
  expectedImpact: z.string(),
  implementation: z.array(z.string()),
  cost: z.enum(['low', 'medium', 'high']),
  timeframe: z.string(),
});

export const FinancialProjectionSchema = z.object({
  period: z.string(),
  revenue: z.number(),
  expenses: z.number(),
  profit: z.number(),
  cashFlow: z.number(),
});

// ============================================================================
// Module Validation
// ============================================================================

export const ModuleManifestSchema = z.object({
  id: z.string(),
  name: z.string(),
  version: z.string().regex(/^\d+\.\d+\.\d+$/),
  description: z.string(),
  dependencies: z.record(z.string()),
  coreVersion: z.string(),
  type: z.enum(['core', 'business', 'data', 'ui', 'integration']),
  category: z.string(),
  author: z.string(),
  license: z.string(),
  entryPoint: z.string(),
  assets: z.array(z.string()),
  size: z.number().positive(),
  permissions: z.array(z.enum(['location', 'storage', 'network', 'camera', 'notifications'])),
  features: z.array(z.string()),
  updateUrl: z.string().url(),
  checksum: z.string(),
  releaseDate: z.string(),
  changelog: z.string(),
  minPlatformVersion: z.string(),
  maxPlatformVersion: z.string().optional(),
  supportedPlatforms: z.array(z.enum(['web', 'ios', 'android', 'desktop'])),
});

// ============================================================================
// Validation Helper Functions
// ============================================================================

export function validateCoordinates(data: unknown) {
  return CoordinatesSchema.parse(data);
}

export function validateAddress(data: unknown) {
  return AddressSchema.parse(data);
}

export function validateUserProfile(data: unknown) {
  return UserProfileSchema.parse(data);
}

export function validateAnalysisParameters(data: unknown) {
  return AnalysisParametersSchema.parse(data);
}

export function validateModuleManifest(data: unknown) {
  return ModuleManifestSchema.parse(data);
}

// ============================================================================
// Type Guards
// ============================================================================

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function isValidUUID(uuid: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid);
}

export function isValidSemver(version: string): boolean {
  const semverRegex = /^\d+\.\d+\.\d+$/;
  return semverRegex.test(version);
}

export function isValidCoordinates(lat: number, lng: number): boolean {
  return lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
}

// Made with Bob
