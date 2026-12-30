/**
 * Business Classifier
 * Classifies businesses as cyclical/seasonal or evergreen
 */

import type { Business, BusinessType } from '@bip/shared';

export interface BusinessClassification {
  type: BusinessType;
  confidence: number; // 0-1
  reasoning: string[];
  seasonalPatterns?: {
    peakMonths: number[];
    lowMonths: number[];
    volatility: number; // 0-1
  };
  characteristics: {
    demandStability: number; // 0-1
    weatherDependency: number; // 0-1
    eventDependency: number; // 0-1
    recurringRevenue: number; // 0-1
  };
}

export interface ClassificationCriteria {
  category: string;
  keywords: string[];
  historicalData?: {
    monthlyRevenue: number[];
    monthlyCustomers: number[];
  };
}

export class BusinessClassifier {
  // Evergreen business categories
  private readonly evergreenCategories = new Set([
    'restaurant',
    'cafe',
    'grocery',
    'pharmacy',
    'laundry',
    'repair',
    'salon',
    'barber',
    'fitness',
    'daycare',
    'tutoring',
    'photography',
    'accounting',
    'legal',
    'medical',
    'dental',
    'veterinary',
    'auto-repair',
    'plumbing',
    'electrical',
    'cleaning',
  ]);

  // Cyclical/seasonal business categories
  private readonly cyclicalCategories = new Set([
    'ice-cream',
    'beach-rental',
    'ski-rental',
    'holiday-decor',
    'tax-preparation',
    'landscaping',
    'pool-service',
    'snow-removal',
    'event-vendor',
    'festival-booth',
    'seasonal-retail',
    'tourism',
    'camping-gear',
    'sports-equipment-rental',
  ]);

  /**
   * Classify a business
   */
  classify(criteria: ClassificationCriteria): BusinessClassification {
    // Check category-based classification
    const categoryType = this.classifyByCategory(criteria.category);
    
    // Analyze keywords
    const keywordType = this.classifyByKeywords(criteria.keywords);
    
    // Analyze historical data if available
    const historicalType = criteria.historicalData
      ? this.classifyByHistoricalData(criteria.historicalData)
      : null;

    // Combine classifications
    return this.combineClassifications(
      categoryType,
      keywordType,
      historicalType,
      criteria
    );
  }

  /**
   * Classify by business category
   */
  private classifyByCategory(category: string): {
    type: BusinessType;
    confidence: number;
  } {
    const normalizedCategory = category.toLowerCase().trim();

    if (this.evergreenCategories.has(normalizedCategory)) {
      return { type: 'evergreen', confidence: 0.8 };
    }

    if (this.cyclicalCategories.has(normalizedCategory)) {
      return { type: 'cyclical', confidence: 0.8 };
    }

    // Default to evergreen with low confidence
    return { type: 'evergreen', confidence: 0.3 };
  }

  /**
   * Classify by keywords
   */
  private classifyByKeywords(keywords: string[]): {
    type: BusinessType;
    confidence: number;
  } {
    const cyclicalKeywords = [
      'seasonal',
      'summer',
      'winter',
      'holiday',
      'festival',
      'event',
      'temporary',
      'pop-up',
      'christmas',
      'halloween',
      'easter',
      'valentine',
    ];

    const evergreenKeywords = [
      'year-round',
      'daily',
      'essential',
      'service',
      'maintenance',
      'repair',
      'healthcare',
      'food',
      'grocery',
    ];

    const normalizedKeywords = keywords.map(k => k.toLowerCase());

    const cyclicalMatches = normalizedKeywords.filter(k =>
      cyclicalKeywords.some(ck => k.includes(ck))
    ).length;

    const evergreenMatches = normalizedKeywords.filter(k =>
      evergreenKeywords.some(ek => k.includes(ek))
    ).length;

    if (cyclicalMatches > evergreenMatches) {
      return {
        type: 'cyclical',
        confidence: Math.min(0.7, cyclicalMatches * 0.2),
      };
    }

    if (evergreenMatches > cyclicalMatches) {
      return {
        type: 'evergreen',
        confidence: Math.min(0.7, evergreenMatches * 0.2),
      };
    }

    return { type: 'evergreen', confidence: 0.3 };
  }

  /**
   * Classify by historical data
   */
  private classifyByHistoricalData(data: {
    monthlyRevenue: number[];
    monthlyCustomers: number[];
  }): {
    type: BusinessType;
    confidence: number;
    seasonalPatterns: {
      peakMonths: number[];
      lowMonths: number[];
      volatility: number;
    };
  } | null {
    if (data.monthlyRevenue.length < 12) {
      return null; // Need at least 12 months of data
    }

    const volatility = this.calculateVolatility(data.monthlyRevenue);
    const { peakMonths, lowMonths } = this.identifySeasonalPatterns(
      data.monthlyRevenue
    );

    // High volatility and clear seasonal patterns indicate cyclical business
    const isCyclical = volatility > 0.3 && peakMonths.length > 0;

    return {
      type: isCyclical ? 'cyclical' : 'evergreen',
      confidence: 0.9,
      seasonalPatterns: {
        peakMonths,
        lowMonths,
        volatility,
      },
    };
  }

  /**
   * Calculate revenue volatility
   */
  private calculateVolatility(monthlyRevenue: number[]): number {
    const mean = monthlyRevenue.reduce((a, b) => a + b, 0) / monthlyRevenue.length;
    const variance =
      monthlyRevenue.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) /
      monthlyRevenue.length;
    const stdDev = Math.sqrt(variance);
    
    // Coefficient of variation (normalized volatility)
    return mean > 0 ? stdDev / mean : 0;
  }

  /**
   * Identify seasonal patterns
   */
  private identifySeasonalPatterns(monthlyRevenue: number[]): {
    peakMonths: number[];
    lowMonths: number[];
  } {
    const mean = monthlyRevenue.reduce((a, b) => a + b, 0) / monthlyRevenue.length;
    const threshold = mean * 0.2; // 20% deviation

    const peakMonths: number[] = [];
    const lowMonths: number[] = [];

    monthlyRevenue.forEach((revenue, index) => {
      if (revenue > mean + threshold) {
        peakMonths.push(index + 1); // 1-indexed months
      } else if (revenue < mean - threshold) {
        lowMonths.push(index + 1);
      }
    });

    return { peakMonths, lowMonths };
  }

  /**
   * Combine multiple classifications
   */
  private combineClassifications(
    categoryType: { type: BusinessType; confidence: number },
    keywordType: { type: BusinessType; confidence: number },
    historicalType: {
      type: BusinessType;
      confidence: number;
      seasonalPatterns: any;
    } | null,
    criteria: ClassificationCriteria
  ): BusinessClassification {
    // Weight historical data most heavily if available
    const weights = {
      category: 0.3,
      keyword: 0.2,
      historical: 0.5,
    };

    let cyclicalScore = 0;
    let evergreenScore = 0;

    // Category score
    if (categoryType.type === 'cyclical') {
      cyclicalScore += categoryType.confidence * weights.category;
    } else {
      evergreenScore += categoryType.confidence * weights.category;
    }

    // Keyword score
    if (keywordType.type === 'cyclical') {
      cyclicalScore += keywordType.confidence * weights.keyword;
    } else {
      evergreenScore += keywordType.confidence * weights.keyword;
    }

    // Historical score
    if (historicalType) {
      if (historicalType.type === 'cyclical') {
        cyclicalScore += historicalType.confidence * weights.historical;
      } else {
        evergreenScore += historicalType.confidence * weights.historical;
      }
    } else {
      // Redistribute historical weight if not available
      const redistributed = weights.historical / 2;
      cyclicalScore += (categoryType.type === 'cyclical' ? categoryType.confidence : 0) * redistributed;
      evergreenScore += (categoryType.type === 'evergreen' ? categoryType.confidence : 0) * redistributed;
    }

    const finalType: BusinessType = cyclicalScore > evergreenScore ? 'cyclical' : 'evergreen';
    const confidence = Math.max(cyclicalScore, evergreenScore);

    return {
      type: finalType,
      confidence,
      reasoning: this.generateReasoning(
        finalType,
        categoryType,
        keywordType,
        historicalType
      ),
      seasonalPatterns: historicalType?.seasonalPatterns,
      characteristics: this.calculateCharacteristics(
        finalType,
        criteria,
        historicalType
      ),
    };
  }

  /**
   * Generate reasoning for classification
   */
  private generateReasoning(
    finalType: BusinessType,
    categoryType: any,
    keywordType: any,
    historicalType: any
  ): string[] {
    const reasoning: string[] = [];

    if (categoryType.confidence > 0.5) {
      reasoning.push(
        `Business category indicates ${categoryType.type} nature`
      );
    }

    if (keywordType.confidence > 0.5) {
      reasoning.push(
        `Keywords suggest ${keywordType.type} business model`
      );
    }

    if (historicalType) {
      reasoning.push(
        `Historical data shows ${historicalType.seasonalPatterns.volatility > 0.3 ? 'high' : 'low'} revenue volatility`
      );
      
      if (historicalType.seasonalPatterns.peakMonths.length > 0) {
        reasoning.push(
          `Peak months: ${historicalType.seasonalPatterns.peakMonths.join(', ')}`
        );
      }
    }

    if (finalType === 'evergreen') {
      reasoning.push('Consistent year-round demand expected');
    } else {
      reasoning.push('Seasonal demand patterns identified');
    }

    return reasoning;
  }

  /**
   * Calculate business characteristics
   */
  private calculateCharacteristics(
    type: BusinessType,
    criteria: ClassificationCriteria,
    historicalType: any
  ): BusinessClassification['characteristics'] {
    const volatility = historicalType?.seasonalPatterns?.volatility || 0;

    return {
      demandStability: type === 'evergreen' ? 0.8 : 0.3,
      weatherDependency: this.assessWeatherDependency(criteria.category),
      eventDependency: this.assessEventDependency(criteria.category),
      recurringRevenue: type === 'evergreen' ? 0.7 : 0.2,
    };
  }

  /**
   * Assess weather dependency
   */
  private assessWeatherDependency(category: string): number {
    const weatherDependent = [
      'ice-cream',
      'beach',
      'ski',
      'landscaping',
      'pool',
      'snow-removal',
      'outdoor',
    ];

    return weatherDependent.some(w => category.toLowerCase().includes(w))
      ? 0.8
      : 0.2;
  }

  /**
   * Assess event dependency
   */
  private assessEventDependency(category: string): number {
    const eventDependent = [
      'event',
      'festival',
      'vendor',
      'catering',
      'entertainment',
      'photography',
    ];

    return eventDependent.some(e => category.toLowerCase().includes(e))
      ? 0.7
      : 0.1;
  }

  /**
   * Batch classify multiple businesses
   */
  async classifyBatch(
    businesses: Array<{
      id: string;
      category: string;
      keywords: string[];
      historicalData?: any;
    }>
  ): Promise<Map<string, BusinessClassification>> {
    const results = new Map<string, BusinessClassification>();

    for (const business of businesses) {
      const classification = this.classify({
        category: business.category,
        keywords: business.keywords,
        historicalData: business.historicalData,
      });
      results.set(business.id, classification);
    }

    return results;
  }
}

// Made with Bob
