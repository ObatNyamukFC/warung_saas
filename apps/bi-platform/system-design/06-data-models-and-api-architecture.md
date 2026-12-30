# Data Models, Database Schemas & API Architecture

## Overview

This document details the complete data model architecture, database schemas for both local and cloud storage, and the microservices API architecture that powers the business intelligence platform.

## Data Model Architecture

```mermaid
graph TB
    subgraph Core Entities
        User[User]
        Business[Business]
        Location[Location]
        Analysis[Analysis]
    end
    
    subgraph Market Data
        Demographics[Demographics]
        Competitors[Competitors]
        Traffic[Traffic Data]
        Events[Events]
    end
    
    subgraph Intelligence
        Opportunity[Opportunity]
        Strategy[Strategy]
        Recommendation[Recommendation]
        Score[Score]
    end
    
    subgraph System
        SyncRecord[Sync Record]
        Module[Module]
        Cache[Cache]
        Audit[Audit Log]
    end
    
    User --> Business
    Business --> Location
    Location --> Analysis
    Analysis --> Market Data
    Analysis --> Intelligence
    Intelligence --> Recommendation
```

## Core Data Models

### User Entity

```typescript
interface User {
  // Identity
  id: string;                   // UUID
  email: string;
  username: string;
  
  // Profile
  profile: {
    firstName: string;
    lastName: string;
    phone?: string;
    avatar?: string;
    bio?: string;
  };
  
  // Account
  accountType: 'free' | 'pro' | 'enterprise';
  status: 'active' | 'suspended' | 'deleted';
  emailVerified: boolean;
  
  // Preferences
  preferences: {
    language: string;
    currency: string;
    timezone: string;
    notifications: NotificationPreferences;
    privacy: PrivacySettings;
  };
  
  // Subscription
  subscription?: {
    plan: string;
    status: 'active' | 'cancelled' | 'expired';
    startDate: Date;
    endDate: Date;
    autoRenew: boolean;
  };
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
  lastLoginAt: Date;
  deviceIds: string[];
  
  // Sync
  version: number;
  syncState: SyncState;
}

interface NotificationPreferences {
  email: boolean;
  push: boolean;
  sms: boolean;
  marketingEmails: boolean;
  productUpdates: boolean;
  weeklyDigest: boolean;
}

interface PrivacySettings {
  shareLocation: boolean;
  shareAnalytics: boolean;
  publicProfile: boolean;
  allowDataCollection: boolean;
}
```

### Business Entity

```typescript
interface Business {
  // Identity
  id: string;
  userId: string;               // Owner
  name: string;
  
  // Classification
  type: string;                 // e.g., "restaurant", "retail"
  category: string;             // e.g., "food_service"
  classification: 'cyclical' | 'evergreen' | 'hybrid';
  
  // Details
  description: string;
  industry: string;
  subIndustry: string;
  tags: string[];
  
  // Location
  locationId: string;
  address: Address;
  coordinates: Coordinates;
  serviceArea?: ServiceArea;
  
  // Status
  status: 'planning' | 'active' | 'paused' | 'closed';
  stage: 'idea' | 'research' | 'planning' | 'launch' | 'operating' | 'scaling';
  
  // Financial
  investment: number;
  monthlyRevenue?: number;
  monthlyExpenses?: number;
  targetRevenue: number;
  
  // Operations
  operatingHours?: OperatingHours;
  employees?: number;
  capacity?: number;
  
  // Market data
  targetMarket: TargetMarket;
  competitors: string[];        // Competitor IDs
  marketAnalysis?: string;      // Analysis ID
  
  // Strategy
  businessPlan?: BusinessPlan;
  salesStrategy?: string;       // Strategy ID
  marketingPlan?: MarketingPlan;
  
  // Performance
  metrics?: BusinessMetrics;
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
  version: number;
  syncState: SyncState;
}

interface ServiceArea {
  type: 'radius' | 'polygon' | 'postal_codes';
  radius?: number;              // meters
  polygon?: Coordinates[];
  postalCodes?: string[];
}

interface BusinessMetrics {
  revenue: TimeSeriesData;
  customers: TimeSeriesData;
  transactions: TimeSeriesData;
  averageOrderValue: number;
  customerAcquisitionCost: number;
  customerLifetimeValue: number;
  churnRate: number;
  growthRate: number;
}
```

### Location Entity

```typescript
interface Location {
  // Identity
  id: string;
  name?: string;
  
  // Geographic
  coordinates: Coordinates;
  address: Address;
  placeId?: string;             // External place ID (Google, etc.)
  
  // Area information
  neighborhood: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  
  // Location characteristics
  locationType: 'storefront' | 'office' | 'warehouse' | 'mobile' | 'online' | 'home';
  zoning: ZoningInfo;
  accessibility: AccessibilityScore;
  visibility: VisibilityScore;
  
  // Nearby features
  nearbyPOIs: POI[];
  transportation: TransportationInfo;
  parking: ParkingInfo;
  
  // Demographics
  demographics: DemographicProfile;
  
  // Traffic
  footTraffic: FootTrafficData;
  
  // Market data
  competitors: CompetitorInfo[];
  marketSaturation: number;
  opportunityScore: number;
  
  // Real estate
  propertyInfo?: PropertyInfo;
  
  // Metadata
  analyzedAt: Date;
  dataQuality: number;          // 0-100
  version: number;
  syncState: SyncState;
}

interface POI {
  id: string;
  name: string;
  type: string;
  category: string;
  coordinates: Coordinates;
  distance: number;             // meters
  relevance: number;            // 0-100
}

interface PropertyInfo {
  type: 'retail' | 'office' | 'industrial' | 'mixed';
  size: number;                 // square meters
  rent?: number;
  forSale?: boolean;
  salePrice?: number;
  condition: 'excellent' | 'good' | 'fair' | 'poor';
  amenities: string[];
}
```

### Analysis Entity

```typescript
interface Analysis {
  // Identity
  id: string;
  userId: string;
  businessId?: string;
  locationId: string;
  
  // Analysis type
  type: 'market' | 'competitor' | 'opportunity' | 'viability' | 'comprehensive';
  status: 'pending' | 'processing' | 'completed' | 'failed';
  
  // Input parameters
  parameters: {
    businessType?: string;
    radius?: number;
    investment?: number;
    targetRevenue?: number;
    timeframe?: number;
  };
  
  // Results
  results: {
    // Location analysis
    locationAnalysis?: LocationAnalysis;
    
    // Market analysis
    marketSize?: number;
    marketGrowth?: number;
    marketTrends?: Trend[];
    
    // Competition
    competitorCount?: number;
    competitionLevel?: string;
    marketSaturation?: number;
    competitiveAdvantages?: string[];
    
    // Demographics
    targetMarketSize?: number;
    demographicFit?: number;
    
    // Opportunity
    opportunityScore?: number;
    opportunities?: Opportunity[];
    risks?: Risk[];
    
    // Viability
    viabilityScore?: number;
    projections?: FinancialProjection[];
    breakEvenMonths?: number;
    
    // Recommendations
    recommendations?: Recommendation[];
    actionPlan?: ActionPlan;
  };
  
  // Classification
  businessClassification?: BusinessClassification;
  
  // Scoring
  scores: {
    overall: number;
    location: number;
    market: number;
    competition: number;
    viability: number;
    confidence: number;
  };
  
  // Data sources
  dataSources: DataSource[];
  dataQuality: number;
  
  // Metadata
  createdAt: Date;
  completedAt?: Date;
  expiresAt?: Date;
  processingTime?: number;      // milliseconds
  version: number;
  syncState: SyncState;
}
```

### Opportunity Entity

```typescript
interface Opportunity {
  // Identity
  id: string;
  analysisId: string;
  userId: string;
  
  // Classification
  type: 'cyclical' | 'evergreen' | 'hybrid' | 'niche' | 'emerging';
  category: string;
  businessType: string;
  
  // Description
  title: string;
  description: string;
  summary: string;
  
  // Location
  locationId: string;
  coordinates: Coordinates;
  serviceArea?: ServiceArea;
  
  // Scoring
  score: number;                // 0-100
  confidence: number;           // 0-100
  potential: 'low' | 'medium' | 'high' | 'exceptional';
  
  // Market assessment
  marketSize: number;
  marketGrowth: number;
  competitionLevel: string;
  entryBarriers: EntryBarrier[];
  
  // Financial
  estimatedInvestment: number;
  projectedRevenue: number;
  projectedProfit: number;
  roi: number;
  breakEvenMonths: number;
  
  // Timing
  timeframe: 'immediate' | 'short-term' | 'medium-term' | 'long-term';
  seasonality?: SeasonalPattern[];
  optimalLaunchDate?: Date;
  
  // Strategy
  recommendedStrategy: string;
  keySuccessFactors: string[];
  criticalActions: string[];
  
  // Risks
  risks: Risk[];
  mitigation: string[];
  
  // Status
  status: 'identified' | 'researching' | 'planning' | 'pursuing' | 'dismissed';
  userNotes?: string;
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
  expiresAt?: Date;
  version: number;
  syncState: SyncState;
}
```

### Strategy Entity

```typescript
interface Strategy {
  // Identity
  id: string;
  businessId: string;
  userId: string;
  opportunityId?: string;
  
  // Strategy type
  type: 'sales' | 'marketing' | 'operations' | 'financial' | 'comprehensive';
  classification: 'cyclical' | 'evergreen' | 'hybrid';
  
  // Overview
  title: string;
  description: string;
  objectives: string[];
  
  // Sales strategy
  salesStrategy?: {
    targetMarket: TargetMarket;
    valueProposition: string;
    pricingStrategy: PricingStrategy;
    salesChannels: SalesChannel[];
    salesTactics: SalesTactic[];
    conversionGoals: ConversionGoals;
  };
  
  // Marketing strategy
  marketingStrategy?: {
    positioning: string;
    messaging: string[];
    channels: MarketingChannel[];
    campaigns: Campaign[];
    budget: BudgetAllocation;
    kpis: KPI[];
  };
  
  // Operational strategy
  operationalStrategy?: {
    businessModel: string;
    revenueStreams: RevenueStream[];
    costStructure: CostStructure;
    keyResources: string[];
    keyActivities: string[];
    keyPartners: string[];
  };
  
  // Financial strategy
  financialStrategy?: {
    fundingNeeds: number;
    fundingSources: string[];
    cashFlowManagement: string[];
    profitabilityTargets: ProfitTarget[];
    financialMilestones: Milestone[];
  };
  
  // Implementation
  actionPlan: ActionPlan;
  timeline: ImplementationTimeline;
  resources: ResourceRequirement[];
  
  // Performance
  kpis: KPI[];
  milestones: Milestone[];
  
  // Status
  status: 'draft' | 'active' | 'paused' | 'completed' | 'archived';
  progress: number;             // 0-100
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
  version: number;
  syncState: SyncState;
}
```

## Database Schemas

### Local Database Schema (SQLite/IndexedDB)

```sql
-- Users table
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  username TEXT UNIQUE NOT NULL,
  profile_data TEXT,           -- JSON
  account_type TEXT,
  status TEXT,
  preferences TEXT,            -- JSON
  subscription_data TEXT,      -- JSON
  created_at INTEGER,
  updated_at INTEGER,
  last_login_at INTEGER,
  version INTEGER,
  sync_state TEXT
);

-- Businesses table
CREATE TABLE businesses (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  name TEXT NOT NULL,
  type TEXT,
  category TEXT,
  classification TEXT,
  description TEXT,
  location_id TEXT,
  address_data TEXT,           -- JSON
  coordinates_data TEXT,       -- JSON
  status TEXT,
  stage TEXT,
  financial_data TEXT,         -- JSON
  operations_data TEXT,        -- JSON
  market_data TEXT,            -- JSON
  strategy_data TEXT,          -- JSON
  metrics_data TEXT,           -- JSON
  created_at INTEGER,
  updated_at INTEGER,
  version INTEGER,
  sync_state TEXT,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (location_id) REFERENCES locations(id)
);

-- Locations table
CREATE TABLE locations (
  id TEXT PRIMARY KEY,
  name TEXT,
  latitude REAL NOT NULL,
  longitude REAL NOT NULL,
  address_data TEXT,           -- JSON
  neighborhood TEXT,
  city TEXT,
  state TEXT,
  country TEXT,
  postal_code TEXT,
  location_type TEXT,
  characteristics_data TEXT,   -- JSON (zoning, accessibility, etc.)
  demographics_data TEXT,      -- JSON
  traffic_data TEXT,           -- JSON
  market_data TEXT,            -- JSON
  property_data TEXT,          -- JSON
  analyzed_at INTEGER,
  data_quality INTEGER,
  version INTEGER,
  sync_state TEXT
);

-- Analyses table
CREATE TABLE analyses (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  business_id TEXT,
  location_id TEXT NOT NULL,
  type TEXT NOT NULL,
  status TEXT NOT NULL,
  parameters_data TEXT,        -- JSON
  results_data TEXT,           -- JSON
  classification_data TEXT,    -- JSON
  scores_data TEXT,            -- JSON
  data_sources TEXT,           -- JSON
  data_quality INTEGER,
  created_at INTEGER,
  completed_at INTEGER,
  expires_at INTEGER,
  processing_time INTEGER,
  version INTEGER,
  sync_state TEXT,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (business_id) REFERENCES businesses(id),
  FOREIGN KEY (location_id) REFERENCES locations(id)
);

-- Opportunities table
CREATE TABLE opportunities (
  id TEXT PRIMARY KEY,
  analysis_id TEXT NOT NULL,
  user_id TEXT NOT NULL,
  type TEXT NOT NULL,
  category TEXT,
  business_type TEXT,
  title TEXT NOT NULL,
  description TEXT,
  summary TEXT,
  location_id TEXT NOT NULL,
  coordinates_data TEXT,       -- JSON
  score INTEGER,
  confidence INTEGER,
  potential TEXT,
  market_data TEXT,            -- JSON
  financial_data TEXT,         -- JSON
  timing_data TEXT,            -- JSON
  strategy_data TEXT,          -- JSON
  risks_data TEXT,             -- JSON
  status TEXT,
  user_notes TEXT,
  created_at INTEGER,
  updated_at INTEGER,
  expires_at INTEGER,
  version INTEGER,
  sync_state TEXT,
  FOREIGN KEY (analysis_id) REFERENCES analyses(id),
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (location_id) REFERENCES locations(id)
);

-- Strategies table
CREATE TABLE strategies (
  id TEXT PRIMARY KEY,
  business_id TEXT NOT NULL,
  user_id TEXT NOT NULL,
  opportunity_id TEXT,
  type TEXT NOT NULL,
  classification TEXT,
  title TEXT NOT NULL,
  description TEXT,
  objectives TEXT,             -- JSON array
  sales_strategy TEXT,         -- JSON
  marketing_strategy TEXT,     -- JSON
  operational_strategy TEXT,   -- JSON
  financial_strategy TEXT,     -- JSON
  action_plan TEXT,            -- JSON
  timeline_data TEXT,          -- JSON
  resources_data TEXT,         -- JSON
  kpis_data TEXT,              -- JSON
  status TEXT,
  progress INTEGER,
  created_at INTEGER,
  updated_at INTEGER,
  version INTEGER,
  sync_state TEXT,
  FOREIGN KEY (business_id) REFERENCES businesses(id),
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (opportunity_id) REFERENCES opportunities(id)
);

-- Sync queue table
CREATE TABLE sync_queue (
  id TEXT PRIMARY KEY,
  entity_type TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  operation TEXT NOT NULL,     -- CREATE, UPDATE, DELETE
  data TEXT,                   -- JSON
  timestamp INTEGER NOT NULL,
  version INTEGER,
  sync_state TEXT NOT NULL,
  retry_count INTEGER DEFAULT 0,
  last_sync_attempt INTEGER,
  conflict_data TEXT,          -- JSON
  user_id TEXT NOT NULL,
  device_id TEXT NOT NULL
);

-- Cache table
CREATE TABLE cache (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  expires_at INTEGER,
  priority INTEGER,
  size INTEGER,
  created_at INTEGER,
  accessed_at INTEGER,
  access_count INTEGER DEFAULT 0
);

-- Indexes for performance
CREATE INDEX idx_businesses_user ON businesses(user_id);
CREATE INDEX idx_businesses_location ON businesses(location_id);
CREATE INDEX idx_analyses_user ON analyses(user_id);
CREATE INDEX idx_analyses_location ON analyses(location_id);
CREATE INDEX idx_opportunities_user ON opportunities(user_id);
CREATE INDEX idx_opportunities_analysis ON opportunities(analysis_id);
CREATE INDEX idx_strategies_business ON strategies(business_id);
CREATE INDEX idx_sync_queue_state ON sync_queue(sync_state);
CREATE INDEX idx_sync_queue_timestamp ON sync_queue(timestamp);
CREATE INDEX idx_cache_expires ON cache(expires_at);
```

### Cloud Database Schema (PostgreSQL)

```sql
-- Users table (with additional cloud features)
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  username VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  profile JSONB,
  account_type VARCHAR(50) NOT NULL DEFAULT 'free',
  status VARCHAR(50) NOT NULL DEFAULT 'active',
  email_verified BOOLEAN DEFAULT FALSE,
  preferences JSONB,
  subscription JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  last_login_at TIMESTAMP WITH TIME ZONE,
  device_ids TEXT[],
  version INTEGER DEFAULT 1,
  deleted_at TIMESTAMP WITH TIME ZONE
);

-- Businesses table
CREATE TABLE businesses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  type VARCHAR(100),
  category VARCHAR(100),
  classification VARCHAR(50),
  description TEXT,
  location_id UUID REFERENCES locations(id),
  address JSONB,
  coordinates GEOGRAPHY(POINT, 4326),
  service_area GEOGRAPHY(POLYGON, 4326),
  status VARCHAR(50) NOT NULL DEFAULT 'planning',
  stage VARCHAR(50),
  financial_data JSONB,
  operations_data JSONB,
  market_data JSONB,
  strategy_data JSONB,
  metrics JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  version INTEGER DEFAULT 1,
  deleted_at TIMESTAMP WITH TIME ZONE
);

-- Locations table
CREATE TABLE locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255),
  coordinates GEOGRAPHY(POINT, 4326) NOT NULL,
  address JSONB,
  neighborhood VARCHAR(100),
  city VARCHAR(100),
  state VARCHAR(100),
  country VARCHAR(100),
  postal_code VARCHAR(20),
  location_type VARCHAR(50),
  characteristics JSONB,
  demographics JSONB,
  traffic_data JSONB,
  market_data JSONB,
  property_info JSONB,
  analyzed_at TIMESTAMP WITH TIME ZONE,
  data_quality INTEGER,
  version INTEGER DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Analyses table
CREATE TABLE analyses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  business_id UUID REFERENCES businesses(id) ON DELETE SET NULL,
  location_id UUID NOT NULL REFERENCES locations(id),
  type VARCHAR(50) NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'pending',
  parameters JSONB,
  results JSONB,
  classification JSONB,
  scores JSONB,
  data_sources JSONB,
  data_quality INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP WITH TIME ZONE,
  expires_at TIMESTAMP WITH TIME ZONE,
  processing_time INTEGER,
  version INTEGER DEFAULT 1
);

-- Opportunities table
CREATE TABLE opportunities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  analysis_id UUID NOT NULL REFERENCES analyses(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type VARCHAR(50) NOT NULL,
  category VARCHAR(100),
  business_type VARCHAR(100),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  summary TEXT,
  location_id UUID NOT NULL REFERENCES locations(id),
  coordinates GEOGRAPHY(POINT, 4326),
  service_area GEOGRAPHY(POLYGON, 4326),
  score INTEGER,
  confidence INTEGER,
  potential VARCHAR(50),
  market_data JSONB,
  financial_data JSONB,
  timing_data JSONB,
  strategy_data JSONB,
  risks JSONB,
  status VARCHAR(50) DEFAULT 'identified',
  user_notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  expires_at TIMESTAMP WITH TIME ZONE,
  version INTEGER DEFAULT 1
);

-- Strategies table
CREATE TABLE strategies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  opportunity_id UUID REFERENCES opportunities(id) ON DELETE SET NULL,
  type VARCHAR(50) NOT NULL,
  classification VARCHAR(50),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  objectives JSONB,
  sales_strategy JSONB,
  marketing_strategy JSONB,
  operational_strategy JSONB,
  financial_strategy JSONB,
  action_plan JSONB,
  timeline JSONB,
  resources JSONB,
  kpis JSONB,
  status VARCHAR(50) DEFAULT 'draft',
  progress INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  version INTEGER DEFAULT 1
);

-- Change log for sync
CREATE TABLE change_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type VARCHAR(50) NOT NULL,
  entity_id UUID NOT NULL,
  operation VARCHAR(20) NOT NULL,
  user_id UUID NOT NULL REFERENCES users(id),
  device_id VARCHAR(100),
  changes JSONB,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  version INTEGER
);

-- Spatial indexes
CREATE INDEX idx_businesses_coordinates ON businesses USING GIST(coordinates);
CREATE INDEX idx_locations_coordinates ON locations USING GIST(coordinates);
CREATE INDEX idx_opportunities_coordinates ON opportunities USING GIST(coordinates);

-- Regular indexes
CREATE INDEX idx_businesses_user ON businesses(user_id) WHERE deleted_at IS NULL;
CREATE INDEX idx_analyses_user ON analyses(user_id);
CREATE INDEX idx_analyses_location ON analyses(location_id);
CREATE INDEX idx_opportunities_user ON opportunities(user_id);
CREATE INDEX idx_strategies_business ON strategies(business_id);
CREATE INDEX idx_change_log_entity ON change_log(entity_type, entity_id);
CREATE INDEX idx_change_log_timestamp ON change_log(timestamp);

-- Full-text search indexes
CREATE INDEX idx_businesses_search ON businesses USING GIN(to_tsvector('english', name || ' ' || COALESCE(description, '')));
CREATE INDEX idx_opportunities_search ON opportunities USING GIN(to_tsvector('english', title || ' ' || COALESCE(description, '')));
```

## API Architecture

### Microservices Overview

```mermaid
graph TB
    subgraph API Gateway
        Gateway[API Gateway]
        Auth[Auth Middleware]
        RateLimit[Rate Limiter]
        LoadBalancer[Load Balancer]
    end
    
    subgraph Core Services
        UserService[User Service]
        BusinessService[Business Service]
        LocationService[Location Service]
    end
    
    subgraph Analysis Services
        AnalysisService[Analysis Service]
        MarketService[Market Intelligence Service]
        CompetitorService[Competitor Analysis Service]
        OpportunityService[Opportunity Service]
    end
    
    subgraph Strategy Services
        StrategyService[Strategy Service]
        PricingService[Pricing Service]
        ForecastService[Forecast Service]
    end
    
    subgraph Data Services
        SyncService[Sync Service]
        CacheService[Cache Service]
        SearchService[Search Service]
    end
    
    subgraph External Services
        MapsAPI[Maps API]
        DemographicsAPI[Demographics API]
        WeatherAPI[Weather API]
    end
    
    Gateway --> Auth
    Auth --> Core Services
    Auth --> Analysis Services
    Auth --> Strategy Services
    Auth --> Data Services
    
    Analysis Services --> External Services
```

### API Endpoints

#### Authentication & User Management

```typescript
// Authentication endpoints
POST   /api/v1/auth/register
POST   /api/v1/auth/login
POST   /api/v1/auth/logout
POST   /api/v1/auth/refresh
POST   /api/v1/auth/verify-email
POST   /api/v1/auth/forgot-password
POST   /api/v1/auth/reset-password

// User endpoints
GET    /api/v1/users/me
PUT    /api/v1/users/me
DELETE /api/v1/users/me
GET    /api/v1/users/me/preferences
PUT    /api/v1/users/me/preferences
GET    /api/v1/users/me/subscription
POST   /api/v1/users/me/subscription
```

#### Business Management

```typescript
// Business CRUD
GET    /api/v1/businesses
POST   /api/v1/businesses
GET    /api/v1/businesses/:id
PUT    /api/v1/businesses/:id
DELETE /api/v1/businesses/:id

// Business operations
GET    /api/v1/businesses/:id/metrics
POST   /api/v1/businesses/:id/metrics
GET    /api/v1/businesses/:id/competitors
GET    /api/v1/businesses/:id/analysis
POST   /api/v1/businesses/:id/analysis
```

#### Location & Market Analysis

```typescript
// Location analysis
POST   /api/v1/locations/analyze
GET    /api/v1/locations/:id
GET    /api/v1/locations/:id/demographics
GET    /api/v1/locations/:id/traffic
GET    /api/v1/locations/:id/competitors
GET    /api/v1/locations/:id/opportunities

// Market intelligence
POST   /api/v1/market/analyze
GET    /api/v1/market/trends
GET    /api/v1/market/demographics
POST   /api/v1/market/compare-locations
GET    /api/v1/market/heatmap
```

#### Analysis & Opportunities

```typescript
// Analysis
GET    /api/v1/analyses
POST   /api/v1/analyses
GET    /api/v1/analyses/:id
DELETE /api/v1/analyses/:id
GET    /api/v1/analyses/:id/results
GET    /api/v1/analyses/:id/report

// Opportunities
GET    /api/v1/opportunities
GET    /api/v1/opportunities/:id
PUT    /api/v1/opportunities/:id
DELETE /api/v1/opportunities/:id
POST   /api/v1/opportunities/:id/pursue
GET    /api/v1/opportunities/search
```

#### Strategy & Planning

```typescript
// Strategy
GET    /api/v1/strategies
POST   /api/v1/strategies
GET    /api/v1/strategies/:id
PUT    /api/v1/strategies/:id
DELETE /api/v1/strategies/:id
POST   /api/v1/strategies/:id/activate

// Strategy generation
POST   /api/v1/strategies/generate
POST   /api/v1/strategies/optimize-pricing
POST   /api/v1/strategies/forecast
```

#### Data Synchronization

```typescript
// Sync
POST   /api/v1/sync/push
POST   /api/v1/sync/pull
GET    /api/v1/sync/status
POST   /api/v1/sync/resolve-conflict
GET    /api/v1/sync/changes

// Module updates
GET    /api/v1/updates/check
GET    /api/v1/updates/available
GET    /api/v1/updates/:moduleId/download
POST   /api/v1/updates/:moduleId/verify
```

### API Request/Response Examples

#### Analyze Location

```typescript
// Request
POST /api/v1/locations/analyze
{
  "coordinates": {
    "latitude": 40.7128,
    "longitude": -74.0060
  },
  "businessType": "restaurant",
  "radius": 1000,
  "analysisType": "comprehensive"
}

// Response
{
  "success": true,
  "data": {
    "analysisId": "uuid",
    "location": {
      "coordinates": {...},
      "address": {...},
      "neighborhood": "Manhattan"
    },
    "scores": {
      "overall": 85,
      "location": 90,
      "market": 82,
      "competition": 75,
      "viability": 88,
      "confidence": 92
    },
    "demographics": {...},
    "competition": {
      "count": 15,
      "level": "high",
      "saturation": 0.75
    },
    "opportunities": [...],
    "recommendations": [...]
  }
}
```

#### Generate Strategy

```typescript
// Request
POST /api/v1/strategies/generate
{
  "businessId": "uuid",
  "opportunityId": "uuid",
  "strategyType": "comprehensive",
  "parameters": {
    "budget": 50000,
    "timeframe": 12,
    "goals": ["revenue", "market-share"]
  }
}

// Response
{
  "success": true,
  "data": {
    "strategyId": "uuid",
    "classification": "hybrid",
    "salesStrategy": {...},
    "marketingStrategy": {...},
    "operationalStrategy": {...},
    "financialStrategy": {...},
    "actionPlan": {
      "phases": [...],
      "milestones": [...],
      "timeline": {...}
    },
    "projections": {
      "revenue": [...],
      "profit": [...],
      "roi": 2.5
    }
  }
}
```

## Best Practices

### Data Management
1. **Normalization**: Normalize data to reduce redundancy
2. **Indexing**: Create indexes on frequently queried fields
3. **Partitioning**: Partition large tables by date or geography
4. **Archiving**: Archive old data to maintain performance
5. **Validation**: Validate all data before storage

### API Design
1. **RESTful**: Follow REST principles
2. **Versioning**: Version APIs for backward compatibility
3. **Pagination**: Paginate large result sets
4. **Rate Limiting**: Implement rate limiting
5. **Error Handling**: Consistent error responses
6. **Documentation**: Comprehensive API documentation
7. **Security**: Authentication, authorization, encryption
8. **Caching**: Cache frequently accessed data
9. **Monitoring**: Monitor API performance and errors
10. **Testing**: Comprehensive API testing

### Performance Optimization
1. **Query Optimization**: Optimize database queries
2. **Connection Pooling**: Use connection pooling
3. **Caching Strategy**: Multi-level caching
4. **Async Processing**: Use async for long operations
5. **Load Balancing**: Distribute load across servers
6. **CDN**: Use CDN for static assets
7. **Compression**: Compress API responses
8. **Batch Operations**: Batch multiple operations
9. **Lazy Loading**: Load data on demand
10. **Monitoring**: Continuous performance monitoring