# Business Intelligence Algorithms: Cyclical vs Evergreen Business Identification

## Overview

This document details the algorithms and methodologies for identifying and classifying business opportunities into two primary categories: cyclical/seasonal businesses (event-based opportunities) and stable/evergreen businesses (year-round operations), along with automated niche market discovery and dynamic sales strategy generation.

## Business Classification System

```mermaid
graph TB
    subgraph Input Data
        LocationData[Location Data]
        MarketData[Market Data]
        SeasonalData[Seasonal Patterns]
        EventData[Event Calendar]
        DemographicData[Demographics]
    end
    
    subgraph Classification Engine
        PatternAnalyzer[Pattern Analyzer]
        SeasonalityDetector[Seasonality Detector]
        StabilityScorer[Stability Scorer]
        EventCorrelator[Event Correlator]
    end
    
    subgraph Business Types
        CyclicalBusiness[Cyclical/Seasonal Business]
        EvergreenBusiness[Evergreen Business]
        HybridBusiness[Hybrid Business]
    end
    
    subgraph Strategy Generator
        CyclicalStrategy[Cyclical Strategy]
        EvergreenStrategy[Evergreen Strategy]
        HybridStrategy[Hybrid Strategy]
    end
    
    Input Data --> Classification Engine
    Classification Engine --> Business Types
    Business Types --> Strategy Generator
```

## Business Type Classification

### Classification Framework

```typescript
interface BusinessClassifier {
  // Classify business type
  classifyBusiness(
    businessType: string,
    location: Coordinates,
    marketData: MarketData
  ): Promise<BusinessClassification>;
  
  // Analyze seasonality
  analyzeSeasonality(
    businessType: string,
    historicalData: TimeSeriesData
  ): Promise<SeasonalityAnalysis>;
  
  // Detect patterns
  detectPatterns(
    data: TimeSeriesData
  ): Promise<Pattern[]>;
  
  // Score stability
  scoreStability(
    businessType: string,
    marketData: MarketData
  ): Promise<StabilityScore>;
}

interface BusinessClassification {
  businessType: string;
  primaryCategory: 'cyclical' | 'evergreen' | 'hybrid';
  confidence: number;           // 0-100
  
  // Classification scores
  scores: {
    cyclicalScore: number;      // 0-100
    evergreenScore: number;     // 0-100
    stabilityScore: number;     // 0-100
    seasonalityScore: number;   // 0-100
  };
  
  // Characteristics
  characteristics: {
    demandPattern: DemandPattern;
    revenueStability: RevenueStability;
    seasonalFactors: SeasonalFactor[];
    eventDependency: EventDependency;
    marketCycles: MarketCycle[];
  };
  
  // Recommendations
  operationalModel: OperationalModel;
  strategicApproach: StrategicApproach;
  riskFactors: RiskFactor[];
  opportunities: Opportunity[];
}
```

### Cyclical/Seasonal Business Detection

```typescript
interface CyclicalBusinessDetector {
  // Detect cyclical patterns
  detectCyclicalPatterns(
    businessType: string,
    location: Coordinates
  ): Promise<CyclicalPattern[]>;
  
  // Identify seasonal opportunities
  identifySeasonalOpportunities(
    location: Coordinates,
    timeframe: TimeRange
  ): Promise<SeasonalOpportunity[]>;
  
  // Analyze event-based opportunities
  analyzeEventOpportunities(
    location: Coordinates,
    eventCalendar: Event[]
  ): Promise<EventOpportunity[]>;
}

interface CyclicalPattern {
  type: 'seasonal' | 'event-based' | 'holiday' | 'weather-dependent' | 'cultural';
  name: string;
  description: string;
  
  // Timing
  peakPeriods: TimePeriod[];
  offPeriods: TimePeriod[];
  transitionPeriods: TimePeriod[];
  
  // Impact
  revenueMultiplier: number;    // Peak vs off-season
  demandVariation: number;      // Percentage variation
  predictability: number;       // 0-100
  
  // Business implications
  preparationTime: number;      // Days needed to prepare
  capitalRequirements: CapitalRequirement;
  inventoryStrategy: InventoryStrategy;
  staffingNeeds: StaffingNeeds;
  
  // Historical data
  historicalPerformance: HistoricalData[];
  successRate: number;          // Percentage
  averageROI: number;
}
```

### Seasonal Business Examples & Patterns

```typescript
interface SeasonalBusinessExamples {
  // Summer seasonal
  summer: {
    businesses: [
      'Ice cream vendors',
      'Beach equipment rentals',
      'Outdoor event services',
      'Swimming pool services',
      'Lawn care services'
    ];
    peakMonths: ['June', 'July', 'August'];
    revenuePattern: 'High summer, low winter';
  };
  
  // Winter seasonal
  winter: {
    businesses: [
      'Snow removal services',
      'Ski equipment rentals',
      'Holiday decoration services',
      'Heating repair services',
      'Winter clothing pop-ups'
    ];
    peakMonths: ['November', 'December', 'January', 'February'];
    revenuePattern: 'High winter, low summer';
  };
  
  // Event-based
  eventBased: {
    businesses: [
      'Festival vendors',
      'Wedding services',
      'Concert merchandise',
      'Sports event catering',
      'Conference services'
    ];
    pattern: 'Spike during events, minimal between';
  };
  
  // Holiday-driven
  holidayDriven: {
    businesses: [
      'Gift shops',
      'Costume rentals',
      'Party supplies',
      'Flower delivery',
      'Greeting card stores'
    ];
    peakPeriods: ['Valentine\'s Day', 'Mother\'s Day', 'Christmas', 'Halloween'];
  };
}
```

### Evergreen Business Detection

```typescript
interface EvergreenBusinessDetector {
  // Identify evergreen characteristics
  identifyEvergreenCharacteristics(
    businessType: string,
    marketData: MarketData
  ): Promise<EvergreenCharacteristics>;
  
  // Assess year-round viability
  assessYearRoundViability(
    businessType: string,
    location: Coordinates
  ): Promise<ViabilityAssessment>;
  
  // Analyze demand stability
  analyzeDemandStability(
    businessType: string,
    historicalData: TimeSeriesData
  ): Promise<DemandStability>;
}

interface EvergreenCharacteristics {
  // Core attributes
  essentialService: boolean;
  consistentDemand: boolean;
  lowSeasonality: boolean;
  recurringRevenue: boolean;
  
  // Stability metrics
  demandVariation: number;      // Low percentage = more stable
  revenueConsistency: number;   // 0-100
  customerRetention: number;    // Percentage
  marketResilience: number;     // 0-100
  
  // Business model
  revenueStreams: RevenueStream[];
  customerBase: CustomerBase;
  competitiveAdvantages: string[];
  
  // Growth potential
  scalability: number;          // 0-100
  expansionOpportunities: string[];
  marketGrowthRate: number;     // Percentage
}
```

### Evergreen Business Examples & Patterns

```typescript
interface EvergreenBusinessExamples {
  // Essential services
  essentialServices: {
    businesses: [
      'Restaurants',
      'Grocery stores',
      'Pharmacies',
      'Gas stations',
      'Laundromats'
    ];
    characteristics: 'Daily necessity, consistent demand';
  };
  
  // Professional services
  professionalServices: {
    businesses: [
      'Photography studios',
      'Accounting services',
      'Legal services',
      'Consulting firms',
      'Real estate agencies'
    ];
    characteristics: 'Ongoing need, relationship-based';
  };
  
  // Repair & maintenance
  repairMaintenance: {
    businesses: [
      'Auto repair shops',
      'Appliance repair',
      'Plumbing services',
      'Electrical services',
      'HVAC services'
    ];
    characteristics: 'Continuous need, emergency services';
  };
  
  // Personal care
  personalCare: {
    businesses: [
      'Hair salons',
      'Barbershops',
      'Nail salons',
      'Fitness centers',
      'Dry cleaners'
    ];
    characteristics: 'Regular recurring visits';
  };
  
  // Retail essentials
  retailEssentials: {
    businesses: [
      'Convenience stores',
      'Hardware stores',
      'Pet supply stores',
      'Bookstores',
      'Coffee shops'
    ];
    characteristics: 'Steady foot traffic, repeat customers';
  };
}
```

## Seasonality Analysis Algorithm

### Time Series Decomposition

```typescript
interface SeasonalityAnalyzer {
  // Decompose time series
  decomposeTimeSeries(
    data: TimeSeriesData
  ): Promise<TimeSeriesDecomposition>;
  
  // Detect seasonal components
  detectSeasonalComponents(
    data: TimeSeriesData
  ): Promise<SeasonalComponent[]>;
  
  // Calculate seasonality index
  calculateSeasonalityIndex(
    data: TimeSeriesData
  ): Promise<SeasonalityIndex>;
  
  // Forecast seasonal patterns
  forecastSeasonalPattern(
    historicalData: TimeSeriesData,
    forecastPeriod: number
  ): Promise<SeasonalForecast>;
}

interface TimeSeriesDecomposition {
  // Components
  trend: number[];              // Long-term direction
  seasonal: number[];           // Seasonal pattern
  cyclical: number[];           // Business cycles
  irregular: number[];          // Random variations
  
  // Metrics
  seasonalStrength: number;     // 0-100
  trendStrength: number;        // 0-100
  cyclicalStrength: number;     // 0-100
  
  // Patterns
  dominantPattern: 'seasonal' | 'trend' | 'cyclical' | 'irregular';
  seasonalPeriod: number;       // Days/months
  peakSeasons: Season[];
  troughSeasons: Season[];
}

interface SeasonalComponent {
  name: string;
  type: 'monthly' | 'quarterly' | 'annual' | 'event-based';
  strength: number;             // 0-100
  pattern: number[];            // Seasonal indices
  peakPeriod: TimePeriod;
  lowPeriod: TimePeriod;
  variation: number;            // Percentage
}
```

### Seasonality Index Calculation

```typescript
class SeasonalityIndexCalculator {
  // Calculate seasonal index for each period
  calculateIndex(data: TimeSeriesData): SeasonalityIndex {
    // 1. Calculate moving average
    const movingAvg = this.calculateMovingAverage(data, 12);
    
    // 2. Calculate ratio to moving average
    const ratios = data.values.map((value, i) => 
      value / movingAvg[i]
    );
    
    // 3. Average ratios for each period
    const seasonalIndices = this.averageByPeriod(ratios, 12);
    
    // 4. Normalize indices
    const normalizedIndices = this.normalize(seasonalIndices);
    
    // 5. Calculate seasonality strength
    const strength = this.calculateStrength(normalizedIndices);
    
    return {
      indices: normalizedIndices,
      strength: strength,
      interpretation: this.interpretStrength(strength)
    };
  }
  
  private calculateStrength(indices: number[]): number {
    // Calculate coefficient of variation
    const mean = indices.reduce((a, b) => a + b) / indices.length;
    const variance = indices.reduce((sum, val) => 
      sum + Math.pow(val - mean, 2), 0
    ) / indices.length;
    const stdDev = Math.sqrt(variance);
    const cv = (stdDev / mean) * 100;
    
    // Convert to 0-100 scale
    return Math.min(cv * 10, 100);
  }
  
  private interpretStrength(strength: number): string {
    if (strength < 10) return 'No seasonality';
    if (strength < 25) return 'Weak seasonality';
    if (strength < 50) return 'Moderate seasonality';
    if (strength < 75) return 'Strong seasonality';
    return 'Very strong seasonality';
  }
}
```

### Event Correlation Analysis

```typescript
interface EventCorrelator {
  // Correlate business performance with events
  correlateWithEvents(
    businessData: TimeSeriesData,
    events: Event[]
  ): Promise<EventCorrelation[]>;
  
  // Identify event-driven opportunities
  identifyEventOpportunities(
    location: Coordinates,
    businessType: string
  ): Promise<EventOpportunity[]>;
  
  // Predict event impact
  predictEventImpact(
    event: Event,
    businessType: string
  ): Promise<EventImpact>;
}

interface EventCorrelation {
  event: Event;
  correlation: number;          // -1 to 1
  significance: number;         // 0-100
  
  // Impact metrics
  revenueImpact: number;        // Percentage change
  trafficImpact: number;        // Percentage change
  demandImpact: number;         // Percentage change
  
  // Timing
  leadTime: number;             // Days before event
  duration: number;             // Days of impact
  lagTime: number;              // Days after event
  
  // Opportunity assessment
  opportunityScore: number;     // 0-100
  preparationNeeds: string[];
  recommendedActions: string[];
}

interface Event {
  id: string;
  name: string;
  type: 'festival' | 'sports' | 'concert' | 'conference' | 'holiday' | 'cultural';
  date: Date;
  duration: number;             // Days
  location: Coordinates;
  expectedAttendance: number;
  
  // Business relevance
  relevantBusinessTypes: string[];
  economicImpact: number;       // Estimated spending
  
  // Historical data
  recurring: boolean;
  frequency: 'annual' | 'monthly' | 'weekly' | 'one-time';
  historicalAttendance: number[];
}
```

## Hybrid Business Model Detection

```typescript
interface HybridBusinessDetector {
  // Detect hybrid characteristics
  detectHybridModel(
    businessType: string,
    marketData: MarketData
  ): Promise<HybridModel>;
  
  // Optimize revenue mix
  optimizeRevenueMix(
    cyclicalRevenue: number,
    evergreenRevenue: number
  ): Promise<OptimalMix>;
  
  // Design hybrid strategy
  designHybridStrategy(
    businessType: string,
    location: Coordinates
  ): Promise<HybridStrategy>;
}

interface HybridModel {
  // Revenue composition
  revenueComposition: {
    cyclical: number;           // Percentage
    evergreen: number;          // Percentage
    optimal: boolean;
  };
  
  // Business components
  evergreenComponent: {
    services: string[];
    revenueStreams: RevenueStream[];
    customerBase: string;
  };
  
  cyclicalComponent: {
    services: string[];
    peakSeasons: Season[];
    eventOpportunities: Event[];
  };
  
  // Strategy
  balancingStrategy: {
    offSeasonActivities: string[];
    peakSeasonMaximization: string[];
    transitionPlanning: string[];
  };
  
  // Risk mitigation
  riskMitigation: {
    cashFlowManagement: string[];
    inventoryStrategy: string[];
    staffingFlexibility: string[];
  };
}
```

### Hybrid Business Examples

```typescript
interface HybridBusinessExamples {
  examples: [
    {
      business: 'Photography Studio',
      evergreen: 'Portrait sessions, passport photos, photo restoration',
      cyclical: 'Wedding photography (spring/summer), graduation photos (spring)',
      strategy: 'Maintain studio for year-round services, scale up for wedding season'
    },
    {
      business: 'Landscaping Company',
      evergreen: 'Lawn maintenance, tree trimming, garden design',
      cyclical: 'Spring planting, fall cleanup, holiday lighting',
      strategy: 'Core maintenance contracts, seasonal service packages'
    },
    {
      business: 'Event Venue',
      evergreen: 'Corporate meetings, training sessions, small gatherings',
      cyclical: 'Weddings (peak season), holiday parties, summer festivals',
      strategy: 'Book corporate events year-round, premium pricing for peak dates'
    },
    {
      business: 'Bakery',
      evergreen: 'Daily bread, pastries, coffee service',
      cyclical: 'Wedding cakes, holiday specialty items, seasonal treats',
      strategy: 'Consistent daily operations, custom orders for special occasions'
    }
  ];
}
```

## Niche Market Discovery Algorithm

```typescript
interface NicheDiscoveryEngine {
  // Discover underserved niches
  discoverNiches(
    location: Coordinates,
    marketData: MarketData
  ): Promise<Niche[]>;
  
  // Analyze market gaps
  analyzeMarketGaps(
    location: Coordinates,
    industry: string
  ): Promise<MarketGap[]>;
  
  // Identify emerging trends
  identifyEmergingTrends(
    location: Coordinates
  ): Promise<EmergingTrend[]>;
  
  // Score niche opportunities
  scoreNicheOpportunity(
    niche: Niche,
    location: Coordinates
  ): Promise<NicheScore>;
}

interface Niche {
  id: string;
  name: string;
  description: string;
  
  // Market characteristics
  marketSize: number;           // Number of potential customers
  marketValue: number;          // Annual revenue potential
  growthRate: number;           // Percentage
  
  // Competition
  competitionLevel: 'none' | 'low' | 'medium' | 'high';
  existingProviders: number;
  marketSaturation: number;     // Percentage
  
  // Target customer
  targetDemographic: DemographicProfile;
  customerNeeds: string[];
  painPoints: string[];
  willingnessToPay: number;     // 0-100
  
  // Opportunity assessment
  opportunityScore: number;     // 0-100
  entryBarriers: EntryBarrier[];
  successFactors: string[];
  risks: string[];
  
  // Business model
  recommendedModels: BusinessModel[];
  revenueStreams: RevenueStream[];
  pricingStrategy: PricingStrategy;
}
```

### Gap Analysis Algorithm

```typescript
class MarketGapAnalyzer {
  // Identify gaps in market
  async identifyGaps(
    location: Coordinates,
    industry: string
  ): Promise<MarketGap[]> {
    // 1. Analyze customer needs
    const customerNeeds = await this.analyzeCustomerNeeds(location);
    
    // 2. Map existing services
    const existingServices = await this.mapExistingServices(location, industry);
    
    // 3. Identify unmet needs
    const unmetNeeds = this.findUnmetNeeds(customerNeeds, existingServices);
    
    // 4. Assess gap viability
    const viableGaps = await this.assessViability(unmetNeeds, location);
    
    // 5. Prioritize opportunities
    return this.prioritizeGaps(viableGaps);
  }
  
  private findUnmetNeeds(
    needs: CustomerNeed[],
    services: Service[]
  ): UnmetNeed[] {
    const unmet: UnmetNeed[] = [];
    
    for (const need of needs) {
      const satisfaction = this.calculateSatisfaction(need, services);
      
      if (satisfaction < 0.7) {  // Less than 70% satisfied
        unmet.push({
          need: need,
          satisfactionLevel: satisfaction,
          gap: 1 - satisfaction,
          affectedCustomers: need.customerCount
        });
      }
    }
    
    return unmet;
  }
  
  private calculateSatisfaction(
    need: CustomerNeed,
    services: Service[]
  ): number {
    // Calculate how well existing services meet this need
    const relevantServices = services.filter(s => 
      s.addresses.includes(need.category)
    );
    
    if (relevantServices.length === 0) return 0;
    
    const totalCapacity = relevantServices.reduce((sum, s) => 
      sum + s.capacity, 0
    );
    
    const demand = need.customerCount * need.frequency;
    
    return Math.min(totalCapacity / demand, 1);
  }
}
```

### Emerging Trend Detection

```typescript
interface TrendDetector {
  // Detect emerging trends
  detectTrends(
    location: Coordinates,
    timeframe: number
  ): Promise<EmergingTrend[]>;
  
  // Analyze trend strength
  analyzeTrendStrength(
    trend: Trend
  ): Promise<TrendStrength>;
  
  // Predict trend trajectory
  predictTrajectory(
    trend: Trend,
    forecastPeriod: number
  ): Promise<TrendTrajectory>;
}

interface EmergingTrend {
  id: string;
  name: string;
  description: string;
  category: string;
  
  // Trend metrics
  growthRate: number;           // Percentage
  adoptionRate: number;         // Percentage
  momentum: number;             // 0-100
  maturity: 'emerging' | 'growing' | 'mainstream' | 'declining';
  
  // Market impact
  marketSize: number;
  projectedGrowth: number[];    // Next 3-5 years
  affectedIndustries: string[];
  
  // Business opportunities
  businessOpportunities: string[];
  targetCustomers: string[];
  competitiveAdvantage: string[];
  
  // Timing
  timeToMarket: number;         // Months
  windowOfOpportunity: number;  // Months
  firstMoverAdvantage: boolean;
  
  // Risk factors
  risks: string[];
  uncertainties: string[];
  requiredInvestment: number;
}
```

### Trend Analysis Sources

```typescript
interface TrendDataSources {
  // Social media signals
  socialMedia: {
    hashtagGrowth: number;
    mentionVolume: number;
    sentimentScore: number;
    influencerAdoption: number;
  };
  
  // Search trends
  searchData: {
    searchVolume: number;
    searchGrowth: number;
    relatedQueries: string[];
    geographicInterest: number;
  };
  
  // Consumer behavior
  consumerData: {
    purchasePatterns: Pattern[];
    spendingTrends: number[];
    categoryGrowth: number;
    demographicAdoption: DemographicBreakdown;
  };
  
  // Industry signals
  industryData: {
    newBusinesses: number;
    investmentActivity: number;
    mediaAttention: number;
    regulatoryChanges: string[];
  };
}
```

## Dynamic Sales Strategy Generation

```typescript
interface SalesStrategyGenerator {
  // Generate sales strategy
  generateStrategy(
    businessType: string,
    classification: BusinessClassification,
    marketData: MarketData
  ): Promise<SalesStrategy>;
  
  // Optimize pricing strategy
  optimizePricing(
    businessType: string,
    marketConditions: MarketConditions
  ): Promise<PricingStrategy>;
  
  // Design customer acquisition plan
  designAcquisitionPlan(
    targetMarket: TargetMarket,
    budget: number
  ): Promise<AcquisitionPlan>;
  
  // Create retention strategy
  createRetentionStrategy(
    customerProfile: CustomerProfile
  ): Promise<RetentionStrategy>;
}

interface SalesStrategy {
  // Strategy overview
  overview: {
    businessType: string;
    classification: 'cyclical' | 'evergreen' | 'hybrid';
    targetMarket: TargetMarket;
    valueProposition: string;
  };
  
  // Cyclical strategy (if applicable)
  cyclicalStrategy?: {
    peakSeasonStrategy: SeasonalStrategy;
    offSeasonStrategy: SeasonalStrategy;
    transitionStrategy: TransitionStrategy;
    inventoryManagement: InventoryStrategy;
    staffingPlan: StaffingPlan;
  };
  
  // Evergreen strategy (if applicable)
  evergreenStrategy?: {
    customerAcquisition: AcquisitionStrategy;
    customerRetention: RetentionStrategy;
    upsellCrossSell: UpsellStrategy;
    referralProgram: ReferralStrategy;
    loyaltyProgram: LoyaltyStrategy;
  };
  
  // Pricing strategy
  pricingStrategy: PricingStrategy;
  
  // Marketing channels
  marketingChannels: MarketingChannel[];
  
  // Sales tactics
  salesTactics: SalesTactic[];
  
  // Performance metrics
  kpis: KPI[];
  
  // Implementation timeline
  timeline: ImplementationTimeline;
}
```

### Cyclical Business Sales Strategy

```typescript
interface CyclicalSalesStrategy {
  // Pre-season preparation
  preSeasonPhase: {
    timing: string;               // "2-3 months before peak"
    activities: [
      'Build inventory',
      'Hire seasonal staff',
      'Launch marketing campaigns',
      'Secure prime locations',
      'Negotiate supplier contracts'
    ];
    budget: BudgetAllocation;
  };
  
  // Peak season execution
  peakSeasonPhase: {
    timing: string;
    activities: [
      'Maximize capacity',
      'Premium pricing',
      'Extended hours',
      'Aggressive marketing',
      'Customer acquisition focus'
    ];
    revenueTarget: number;
    profitMargin: number;
  };
  
  // Off-season strategy
  offSeasonPhase: {
    timing: string;
    activities: [
      'Reduce overhead',
      'Maintain core customers',
      'Plan next season',
      'Diversify revenue',
      'Build relationships'
    ];
    survivalStrategy: string[];
  };
  
  // Cash flow management
  cashFlowStrategy: {
    peakSeasonSavings: number;    // Percentage to save
    offSeasonBudget: number;
    emergencyFund: number;
    creditLineNeeds: number;
  };
}
```

### Evergreen Business Sales Strategy

```typescript
interface EvergreenSalesStrategy {
  // Customer acquisition
  acquisition: {
    channels: [
      {
        channel: 'Local SEO',
        budget: number,
        expectedCAC: number,
        expectedConversion: number
      },
      {
        channel: 'Social Media',
        budget: number,
        expectedCAC: number,
        expectedConversion: number
      },
      {
        channel: 'Referrals',
        budget: number,
        expectedCAC: number,
        expectedConversion: number
      }
    ];
    totalBudget: number;
    targetCustomers: number;
  };
  
  // Customer retention
  retention: {
    strategies: [
      'Loyalty program',
      'Subscription model',
      'Regular communication',
      'Exceptional service',
      'Community building'
    ];
    targetRetentionRate: number;  // Percentage
    lifetimeValueGoal: number;
  };
  
  // Revenue optimization
  revenueOptimization: {
    upsellOpportunities: string[];
    crossSellProducts: string[];
    pricingTiers: PricingTier[];
    packageDeals: Package[];
  };
  
  // Consistent growth
  growthStrategy: {
    monthlyGrowthTarget: number;  // Percentage
    expansionPlan: string[];
    marketPenetration: number;    // Target percentage
    newServiceLaunch: string[];
  };
}
```

### Pricing Strategy Optimization

```typescript
interface PricingOptimizer {
  // Optimize pricing
  optimizePricing(
    businessType: string,
    costs: CostStructure,
    market: MarketConditions
  ): Promise<OptimalPricing>;
  
  // Dynamic pricing
  calculateDynamicPricing(
    basePrice: number,
    demand: number,
    competition: number
  ): Promise<DynamicPrice>;
  
  // Value-based pricing
  calculateValueBasedPricing(
    customerValue: number,
    alternatives: Alternative[]
  ): Promise<ValuePrice>;
}

interface OptimalPricing {
  // Recommended pricing
  recommendedPrice: number;
  priceRange: {
    minimum: number;            // Break-even + margin
    optimal: number;            // Profit maximization
    maximum: number;            // Market ceiling
  };
  
  // Pricing strategy
  strategy: 'penetration' | 'premium' | 'competitive' | 'value-based' | 'dynamic';
  rationale: string;
  
  // Seasonal adjustments (if cyclical)
  seasonalPricing?: {
    peakSeason: number;
    offSeason: number;
    shoulderSeason: number;
  };
  
  // Competitive positioning
  competitivePosition: {
    vsCompetitors: number;      // Percentage difference
    positioning: 'budget' | 'mid-range' | 'premium' | 'luxury';
    justification: string[];
  };
  
  // Profit projections
  projections: {
    unitsSold: number;
    revenue: number;
    profit: number;
    margin: number;             // Percentage
  };
}
```

## Implementation Checklist

### Phase 1: Classification System
- [ ] Build business type classifier
- [ ] Implement seasonality analyzer
- [ ] Create pattern detection algorithms
- [ ] Develop stability scoring
- [ ] Build hybrid model detector

### Phase 2: Niche Discovery
- [ ] Implement gap analysis
- [ ] Build trend detection system
- [ ] Create opportunity scoring
- [ ] Develop market sizing algorithms
- [ ] Build competitive analysis

### Phase 3: Strategy Generation
- [ ] Build cyclical strategy generator
- [ ] Create evergreen strategy generator
- [ ] Implement hybrid strategy optimizer
- [ ] Develop pricing optimizer
- [ ] Build sales tactic recommender

### Phase 4: Intelligence Enhancement
- [ ] Integrate machine learning models
- [ ] Add predictive analytics
- [ ] Implement recommendation engine
- [ ] Build performance tracking
- [ ] Create feedback loops

### Phase 5: Validation & Refinement
- [ ] Validate algorithms with historical data
- [ ] A/B test recommendations
- [ ] Refine scoring models
- [ ] Optimize performance
- [ ] Document best practices

## Best Practices

1. **Data-Driven Classification**: Use multiple data sources for accurate classification
2. **Historical Validation**: Validate patterns with historical performance data
3. **Local Context**: Consider local market conditions and culture
4. **Continuous Learning**: Update models based on actual outcomes
5. **Transparent Scoring**: Explain how scores are calculated
6. **Actionable Insights**: Provide specific, implementable recommendations
7. **Risk Assessment**: Always include risk factors and mitigation strategies
8. **Flexibility**: Allow for hybrid models and edge cases
9. **User Feedback**: Incorporate user feedback to improve accuracy
10. **Regular Updates**: Keep trend data and market intelligence current