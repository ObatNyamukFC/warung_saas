/**
 * Shared Types for Business Intelligence Platform
 * Based on system design documentation
 */

// ============================================================================
// Core Types
// ============================================================================

export type UUID = string;
export type Timestamp = number;
export type ISODateString = string;

// ============================================================================
// Sync Types
// ============================================================================

export enum SyncState {
  SYNCED = 'synced',
  PENDING = 'pending',
  SYNCING = 'syncing',
  CONFLICT = 'conflict',
  ERROR = 'error',
  OFFLINE = 'offline',
}

export interface SyncMetadata {
  version: number;
  syncState: SyncState;
  lastSyncAt?: Timestamp;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// ============================================================================
// Geographic Types
// ============================================================================

export interface Coordinates {
  latitude: number;
  longitude: number;
  accuracy?: number;
}

export interface GeoBounds {
  northeast: Coordinates;
  southwest: Coordinates;
}

export interface Address {
  street?: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  formattedAddress: string;
}

// ============================================================================
// User Types
// ============================================================================

export enum AccountType {
  FREE = 'free',
  PRO = 'pro',
  ENTERPRISE = 'enterprise',
}

export enum UserStatus {
  ACTIVE = 'active',
  SUSPENDED = 'suspended',
  DELETED = 'deleted',
}

export interface NotificationPreferences {
  email: boolean;
  push: boolean;
  sms: boolean;
  marketingEmails: boolean;
  productUpdates: boolean;
  weeklyDigest: boolean;
}

export interface PrivacySettings {
  shareLocation: boolean;
  shareAnalytics: boolean;
  publicProfile: boolean;
  allowDataCollection: boolean;
}

export interface UserPreferences {
  language: string;
  currency: string;
  timezone: string;
  notifications: NotificationPreferences;
  privacy: PrivacySettings;
}

export interface UserProfile {
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  bio?: string;
}

export interface Subscription {
  plan: string;
  status: 'active' | 'cancelled' | 'expired';
  startDate: ISODateString;
  endDate: ISODateString;
  autoRenew: boolean;
}

export interface User extends SyncMetadata {
  id: UUID;
  email: string;
  username: string;
  profile: UserProfile;
  accountType: AccountType;
  status: UserStatus;
  emailVerified: boolean;
  preferences: UserPreferences;
  subscription?: Subscription;
  lastLoginAt?: Timestamp;
  deviceIds: string[];
}

// ============================================================================
// Business Types
// ============================================================================

export enum BusinessClassification {
  CYCLICAL = 'cyclical',
  EVERGREEN = 'evergreen',
  HYBRID = 'hybrid',
}

export enum BusinessStatus {
  PLANNING = 'planning',
  ACTIVE = 'active',
  PAUSED = 'paused',
  CLOSED = 'closed',
}

export enum BusinessStage {
  IDEA = 'idea',
  RESEARCH = 'research',
  PLANNING = 'planning',
  LAUNCH = 'launch',
  OPERATING = 'operating',
  SCALING = 'scaling',
}

export interface OperatingHours {
  monday?: { open: string; close: string };
  tuesday?: { open: string; close: string };
  wednesday?: { open: string; close: string };
  thursday?: { open: string; close: string };
  friday?: { open: string; close: string };
  saturday?: { open: string; close: string };
  sunday?: { open: string; close: string };
}

export interface ServiceArea {
  type: 'radius' | 'polygon' | 'postal_codes';
  radius?: number;
  polygon?: Coordinates[];
  postalCodes?: string[];
}

export interface TargetMarket {
  segments: string[];
  demographics: string[];
  size: number;
  description: string;
}

export interface BusinessMetrics {
  revenue: number[];
  customers: number[];
  transactions: number[];
  averageOrderValue: number;
  customerAcquisitionCost: number;
  customerLifetimeValue: number;
  churnRate: number;
  growthRate: number;
}

export interface Business extends SyncMetadata {
  id: UUID;
  userId: UUID;
  name: string;
  type: string;
  category: string;
  classification: BusinessClassification;
  description: string;
  industry: string;
  subIndustry: string;
  tags: string[];
  locationId: UUID;
  address: Address;
  coordinates: Coordinates;
  serviceArea?: ServiceArea;
  status: BusinessStatus;
  stage: BusinessStage;
  investment: number;
  monthlyRevenue?: number;
  monthlyExpenses?: number;
  targetRevenue: number;
  operatingHours?: OperatingHours;
  employees?: number;
  capacity?: number;
  targetMarket: TargetMarket;
  competitors: UUID[];
  marketAnalysisId?: UUID;
  metrics?: BusinessMetrics;
}

// ============================================================================
// Location Types
// ============================================================================

export enum LocationType {
  STOREFRONT = 'storefront',
  OFFICE = 'office',
  WAREHOUSE = 'warehouse',
  MOBILE = 'mobile',
  ONLINE = 'online',
  HOME = 'home',
}

export interface ZoningInfo {
  zone: string;
  allowedBusinessTypes: string[];
  restrictions: string[];
  permits: PermitRequirement[];
  complianceRequirements: string[];
}

export interface PermitRequirement {
  type: string;
  description: string;
  estimatedCost: number;
  processingTime: number;
  difficulty: 'easy' | 'moderate' | 'difficult';
}

export interface AccessibilityScore {
  overall: number;
  factors: {
    publicTransport: number;
    roadAccess: number;
    walkability: number;
    parking: number;
    disabilityAccess: number;
  };
  strengths: string[];
  weaknesses: string[];
}

export interface VisibilityScore {
  overall: number;
  factors: {
    streetVisibility: number;
    signageOpportunity: number;
    landmarkProximity: number;
    trafficExposure: number;
  };
  estimatedDailyExposure: number;
}

export interface POI {
  id: UUID;
  name: string;
  type: string;
  category: string;
  coordinates: Coordinates;
  distance: number;
  relevance: number;
}

export interface TransportationInfo {
  nearestBusStop?: { distance: number; routes: string[] };
  nearestSubway?: { distance: number; lines: string[] };
  nearestTrain?: { distance: number; lines: string[] };
  parkingAvailability: 'abundant' | 'moderate' | 'limited' | 'none';
}

export interface ParkingInfo {
  streetParking: boolean;
  paidParking: boolean;
  freeParking: boolean;
  parkingLots: number;
  averageCost?: number;
}

export interface DemographicProfile {
  totalPopulation: number;
  ageDistribution: Record<string, number>;
  incomeDistribution: Record<string, number>;
  medianIncome: number;
  averageIncome: number;
  educationLevel: Record<string, number>;
  employmentRate: number;
  averageHouseholdSize: number;
  homeownershipRate: number;
}

export interface FootTrafficData {
  averageDailyTraffic: number;
  peakTraffic: number;
  minimumTraffic: number;
  hourlyPattern: Array<{ hour: number; traffic: number }>;
  weeklyPattern: Array<{ day: string; traffic: number }>;
}

export interface CompetitorInfo {
  id: UUID;
  name: string;
  businessType: string;
  distance: number;
  rating: number;
  reviewCount: number;
  priceLevel: number;
}

export interface PropertyInfo {
  type: 'retail' | 'office' | 'industrial' | 'mixed';
  size: number;
  rent?: number;
  forSale?: boolean;
  salePrice?: number;
  condition: 'excellent' | 'good' | 'fair' | 'poor';
  amenities: string[];
}

export interface Location extends SyncMetadata {
  id: UUID;
  name?: string;
  coordinates: Coordinates;
  address: Address;
  placeId?: string;
  neighborhood: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  locationType: LocationType;
  zoning: ZoningInfo;
  accessibility: AccessibilityScore;
  visibility: VisibilityScore;
  nearbyPOIs: POI[];
  transportation: TransportationInfo;
  parking: ParkingInfo;
  demographics: DemographicProfile;
  footTraffic: FootTrafficData;
  competitors: CompetitorInfo[];
  marketSaturation: number;
  opportunityScore: number;
  propertyInfo?: PropertyInfo;
  analyzedAt: Timestamp;
  dataQuality: number;
}

// ============================================================================
// Analysis Types
// ============================================================================

export enum AnalysisType {
  MARKET = 'market',
  COMPETITOR = 'competitor',
  OPPORTUNITY = 'opportunity',
  VIABILITY = 'viability',
  COMPREHENSIVE = 'comprehensive',
}

export enum AnalysisStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
}

export interface AnalysisParameters {
  businessType?: string;
  radius?: number;
  investment?: number;
  targetRevenue?: number;
  timeframe?: number;
}

export interface Trend {
  name: string;
  description: string;
  growthRate: number;
  relevantBusinessTypes: string[];
  timeframe: 'short-term' | 'medium-term' | 'long-term';
}

export interface Opportunity {
  id: UUID;
  type: string;
  description: string;
  score: number;
  potential: 'high' | 'medium' | 'low';
  timeframe: 'immediate' | 'short-term' | 'medium-term' | 'long-term';
  requirements: string[];
  expectedReturn: number;
}

export interface Risk {
  id: UUID;
  type: string;
  description: string;
  probability: number;
  impact: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
  mitigation: string[];
  contingency: string[];
}

export interface Recommendation {
  type: 'strategic' | 'operational' | 'financial' | 'marketing';
  priority: 'high' | 'medium' | 'low';
  recommendation: string;
  expectedImpact: string;
  implementation: string[];
  cost: 'low' | 'medium' | 'high';
  timeframe: string;
}

export interface FinancialProjection {
  period: string;
  revenue: number;
  expenses: number;
  profit: number;
  cashFlow: number;
}

export interface ActionPlan {
  phases: Array<{
    name: string;
    duration: number;
    tasks: string[];
    milestones: string[];
  }>;
  totalDuration: number;
  estimatedCost: number;
}

export interface AnalysisResults {
  locationAnalysis?: any;
  marketSize?: number;
  marketGrowth?: number;
  marketTrends?: Trend[];
  competitorCount?: number;
  competitionLevel?: string;
  marketSaturation?: number;
  competitiveAdvantages?: string[];
  targetMarketSize?: number;
  demographicFit?: number;
  opportunityScore?: number;
  opportunities?: Opportunity[];
  risks?: Risk[];
  viabilityScore?: number;
  projections?: FinancialProjection[];
  breakEvenMonths?: number;
  recommendations?: Recommendation[];
  actionPlan?: ActionPlan;
}

export interface AnalysisScores {
  overall: number;
  location: number;
  market: number;
  competition: number;
  viability: number;
  confidence: number;
}

export interface DataSource {
  name: string;
  type: string;
  lastUpdated: Timestamp;
  reliability: number;
}

export interface Analysis extends SyncMetadata {
  id: UUID;
  userId: UUID;
  businessId?: UUID;
  locationId: UUID;
  type: AnalysisType;
  status: AnalysisStatus;
  parameters: AnalysisParameters;
  results: AnalysisResults;
  businessClassification?: BusinessClassification;
  scores: AnalysisScores;
  dataSources: DataSource[];
  dataQuality: number;
  completedAt?: Timestamp;
  expiresAt?: Timestamp;
  processingTime?: number;
}

// ============================================================================
// Module Types
// ============================================================================

export enum ModuleType {
  CORE = 'core',
  BUSINESS = 'business',
  DATA = 'data',
  UI = 'ui',
  INTEGRATION = 'integration',
}

export enum ModuleState {
  UNLOADED = 'unloaded',
  LOADING = 'loading',
  READY = 'ready',
  RUNNING = 'running',
  UPDATING = 'updating',
  ERROR = 'error',
  DISABLED = 'disabled',
}

export enum Platform {
  WEB = 'web',
  IOS = 'ios',
  ANDROID = 'android',
  DESKTOP = 'desktop',
}

export enum Permission {
  LOCATION = 'location',
  STORAGE = 'storage',
  NETWORK = 'network',
  CAMERA = 'camera',
  NOTIFICATIONS = 'notifications',
}

export interface ModuleManifest {
  id: string;
  name: string;
  version: string;
  description: string;
  dependencies: Record<string, string>;
  coreVersion: string;
  type: ModuleType;
  category: string;
  author: string;
  license: string;
  entryPoint: string;
  assets: string[];
  size: number;
  permissions: Permission[];
  features: string[];
  updateUrl: string;
  checksum: string;
  releaseDate: ISODateString;
  changelog: string;
  minPlatformVersion: string;
  maxPlatformVersion?: string;
  supportedPlatforms: Platform[];
}

// ============================================================================
// Export all types
// ============================================================================

export * from './validation';

// Made with Bob
