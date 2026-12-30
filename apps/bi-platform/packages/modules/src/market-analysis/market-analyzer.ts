/**
 * Market Analyzer
 * Analyzes market conditions and opportunities
 */

import type { 
  Location, 
  Business, 
  MarketAnalysis,
  Coordinates,
  DemographicData,
  CompetitorAnalysis,
  MarketDensity
} from '@bip/shared';
import { calculateDistance } from '@bip/shared';

export interface MarketAnalysisOptions {
  location: Coordinates;
  radius: number; // in meters
  businessType?: string;
  includeCompetitors?: boolean;
  includeDemographics?: boolean;
  includeFootTraffic?: boolean;
}

export interface MarketOpportunity {
  score: number; // 0-100
  type: 'cyclical' | 'evergreen';
  businessCategory: string;
  reasoning: string[];
  risks: string[];
  recommendations: string[];
  estimatedRevenue?: {
    min: number;
    max: number;
    currency: string;
  };
}

export class MarketAnalyzer {
  /**
   * Analyze market conditions for a location
   */
  async analyzeMarket(
    options: MarketAnalysisOptions
  ): Promise<MarketAnalysis> {
    const competitors = options.includeCompetitors
      ? await this.analyzeCompetitors(options.location, options.radius, options.businessType)
      : undefined;

    const demographics = options.includeDemographics
      ? await this.analyzeDemographics(options.location, options.radius)
      : undefined;

    const footTraffic = options.includeFootTraffic
      ? await this.analyzeFootTraffic(options.location, options.radius)
      : undefined;

    const marketDensity = this.calculateMarketDensity(
      options.location,
      options.radius,
      competitors?.competitors || []
    );

    const opportunities = this.identifyOpportunities({
      location: options.location,
      competitors,
      demographics,
      footTraffic,
      marketDensity,
    });

    return {
      id: crypto.randomUUID(),
      locationId: '', // Will be set by caller
      analysisType: 'market',
      status: 'completed',
      data: {
        competitors,
        demographics,
        footTraffic,
        marketDensity,
        opportunities,
      },
      score: this.calculateOverallScore(opportunities),
      recommendations: this.generateRecommendations(opportunities),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
  }

  /**
   * Analyze competitors in the area
   */
  private async analyzeCompetitors(
    location: Coordinates,
    radius: number,
    businessType?: string
  ): Promise<CompetitorAnalysis> {
    // This would typically fetch from database or external API
    // For now, return a structure
    const competitors: Business[] = []; // Fetch from DB

    const nearby = competitors.filter((competitor) => {
      if (businessType && competitor.category !== businessType) {
        return false;
      }
      const distance = calculateDistance(location, competitor.location.coordinates);
      return distance <= radius;
    });

    const byCategory = this.groupByCategory(nearby);
    const saturationLevel = this.calculateSaturation(nearby.length, radius);

    return {
      totalCompetitors: nearby.length,
      competitors: nearby,
      byCategory,
      averageDistance: this.calculateAverageDistance(location, nearby),
      saturationLevel,
      dominantPlayers: this.identifyDominantPlayers(nearby),
    };
  }

  /**
   * Analyze demographics of the area
   */
  private async analyzeDemographics(
    location: Coordinates,
    radius: number
  ): Promise<DemographicData> {
    // This would typically fetch from census data or external API
    return {
      population: 0,
      ageDistribution: {},
      incomeLevel: 'medium',
      educationLevel: 'medium',
      employmentRate: 0,
      householdSize: 0,
    };
  }

  /**
   * Analyze foot traffic patterns
   */
  private async analyzeFootTraffic(
    location: Coordinates,
    radius: number
  ): Promise<{
    averageDaily: number;
    peakHours: number[];
    weekdayVsWeekend: { weekday: number; weekend: number };
    seasonal: Record<string, number>;
  }> {
    // This would typically fetch from foot traffic data providers
    return {
      averageDaily: 0,
      peakHours: [],
      weekdayVsWeekend: { weekday: 0, weekend: 0 },
      seasonal: {},
    };
  }

  /**
   * Calculate market density
   */
  private calculateMarketDensity(
    location: Coordinates,
    radius: number,
    competitors: Business[]
  ): MarketDensity {
    const area = Math.PI * Math.pow(radius / 1000, 2); // km²
    const density = competitors.length / area;

    let level: 'low' | 'medium' | 'high' | 'saturated';
    if (density < 5) level = 'low';
    else if (density < 15) level = 'medium';
    else if (density < 30) level = 'high';
    else level = 'saturated';

    return {
      level,
      competitorsPerKm2: density,
      totalCompetitors: competitors.length,
      areaKm2: area,
    };
  }

  /**
   * Identify market opportunities
   */
  private identifyOpportunities(data: {
    location: Coordinates;
    competitors?: CompetitorAnalysis;
    demographics?: DemographicData;
    footTraffic?: any;
    marketDensity: MarketDensity;
  }): MarketOpportunity[] {
    const opportunities: MarketOpportunity[] = [];

    // Identify underserved categories
    if (data.competitors) {
      const underserved = this.findUnderservedCategories(data.competitors);
      opportunities.push(...underserved);
    }

    // Identify seasonal opportunities
    const seasonal = this.identifySeasonalOpportunities(data);
    opportunities.push(...seasonal);

    // Identify evergreen opportunities
    const evergreen = this.identifyEvergreenOpportunities(data);
    opportunities.push(...evergreen);

    return opportunities.sort((a, b) => b.score - a.score);
  }

  /**
   * Find underserved business categories
   */
  private findUnderservedCategories(
    competitors: CompetitorAnalysis
  ): MarketOpportunity[] {
    const opportunities: MarketOpportunity[] = [];
    
    // Essential services that are underrepresented
    const essentialCategories = [
      'restaurant',
      'cafe',
      'grocery',
      'pharmacy',
      'laundry',
      'repair',
      'salon',
      'fitness',
    ];

    for (const category of essentialCategories) {
      const count = competitors.byCategory[category]?.length || 0;
      
      if (count < 3) { // Underserved if less than 3 competitors
        opportunities.push({
          score: 85 - (count * 10),
          type: 'evergreen',
          businessCategory: category,
          reasoning: [
            `Only ${count} ${category} businesses in the area`,
            'High demand for essential services',
            'Low competition provides market entry advantage',
          ],
          risks: [
            'Need to validate actual demand',
            'Consider accessibility and parking',
          ],
          recommendations: [
            'Conduct customer surveys',
            'Analyze foot traffic patterns',
            'Study successful competitors in nearby areas',
          ],
        });
      }
    }

    return opportunities;
  }

  /**
   * Identify seasonal/cyclical opportunities
   */
  private identifySeasonalOpportunities(data: any): MarketOpportunity[] {
    const opportunities: MarketOpportunity[] = [];

    // Event-based opportunities
    opportunities.push({
      score: 70,
      type: 'cyclical',
      businessCategory: 'event-vendor',
      reasoning: [
        'Seasonal events and festivals create temporary demand',
        'Lower capital investment required',
        'Flexible business model',
      ],
      risks: [
        'Income inconsistency',
        'Weather dependent',
        'Requires event calendar planning',
      ],
      recommendations: [
        'Research local event calendar',
        'Build relationships with event organizers',
        'Diversify across multiple event types',
      ],
    });

    return opportunities;
  }

  /**
   * Identify evergreen opportunities
   */
  private identifyEvergreenOpportunities(data: any): MarketOpportunity[] {
    const opportunities: MarketOpportunity[] = [];

    // Service-based evergreen businesses
    const services = [
      {
        category: 'photography',
        score: 75,
        reasoning: [
          'Consistent demand for events and portraits',
          'Low overhead costs',
          'Scalable business model',
        ],
      },
      {
        category: 'tutoring',
        score: 80,
        reasoning: [
          'Year-round demand from students',
          'Can operate from home',
          'High profit margins',
        ],
      },
    ];

    for (const service of services) {
      opportunities.push({
        score: service.score,
        type: 'evergreen',
        businessCategory: service.category,
        reasoning: service.reasoning,
        risks: [
          'Requires building reputation',
          'Competition from established players',
        ],
        recommendations: [
          'Start with competitive pricing',
          'Build online presence',
          'Collect customer testimonials',
        ],
      });
    }

    return opportunities;
  }

  /**
   * Calculate overall market score
   */
  private calculateOverallScore(opportunities: MarketOpportunity[]): number {
    if (opportunities.length === 0) return 0;
    
    const avgScore = opportunities.reduce((sum, opp) => sum + opp.score, 0) / opportunities.length;
    return Math.round(avgScore);
  }

  /**
   * Generate recommendations
   */
  private generateRecommendations(opportunities: MarketOpportunity[]): string[] {
    const recommendations: string[] = [];

    if (opportunities.length === 0) {
      recommendations.push('Market appears saturated. Consider nearby locations.');
      return recommendations;
    }

    const topOpportunity = opportunities[0];
    recommendations.push(
      `Top opportunity: ${topOpportunity.businessCategory} (score: ${topOpportunity.score})`,
      ...topOpportunity.recommendations.slice(0, 3)
    );

    return recommendations;
  }

  /**
   * Helper: Group businesses by category
   */
  private groupByCategory(businesses: Business[]): Record<string, Business[]> {
    return businesses.reduce((acc, business) => {
      const category = business.category || 'other';
      if (!acc[category]) acc[category] = [];
      acc[category].push(business);
      return acc;
    }, {} as Record<string, Business[]>);
  }

  /**
   * Helper: Calculate average distance
   */
  private calculateAverageDistance(
    location: Coordinates,
    businesses: Business[]
  ): number {
    if (businesses.length === 0) return 0;
    
    const totalDistance = businesses.reduce((sum, business) => {
      return sum + calculateDistance(location, business.location.coordinates);
    }, 0);

    return totalDistance / businesses.length;
  }

  /**
   * Helper: Calculate saturation level
   */
  private calculateSaturation(
    competitorCount: number,
    radius: number
  ): 'low' | 'medium' | 'high' | 'saturated' {
    const area = Math.PI * Math.pow(radius / 1000, 2);
    const density = competitorCount / area;

    if (density < 5) return 'low';
    if (density < 15) return 'medium';
    if (density < 30) return 'high';
    return 'saturated';
  }

  /**
   * Helper: Identify dominant players
   */
  private identifyDominantPlayers(businesses: Business[]): Business[] {
    // Sort by some metric (e.g., size, reviews, etc.)
    // For now, just return top 3
    return businesses.slice(0, 3);
  }
}

// Made with Bob
