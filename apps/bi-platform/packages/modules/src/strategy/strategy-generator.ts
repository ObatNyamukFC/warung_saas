/**
 * Strategy Generator
 * Generates business strategies and go-to-market plans
 */

import type { BusinessType, MarketAnalysis } from '@bip/shared';

export interface StrategyOptions {
  businessType: BusinessType;
  category: string;
  budget: number;
  timeline: number; // in days
  marketAnalysis?: MarketAnalysis;
}

export interface BusinessStrategy {
  id: string;
  type: BusinessType;
  category: string;
  phases: StrategyPhase[];
  totalCost: number;
  estimatedRevenue: {
    monthly: { min: number; max: number };
    yearly: { min: number; max: number };
  };
  risks: Risk[];
  successFactors: string[];
  kpis: KPI[];
  createdAt: number;
}

export interface StrategyPhase {
  name: string;
  duration: number; // in days
  tasks: Task[];
  cost: number;
  milestones: string[];
}

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  estimatedHours: number;
  dependencies: string[];
  resources: string[];
}

export interface Risk {
  category: 'financial' | 'operational' | 'market' | 'legal';
  description: string;
  probability: 'low' | 'medium' | 'high';
  impact: 'low' | 'medium' | 'high';
  mitigation: string;
}

export interface KPI {
  name: string;
  target: number;
  unit: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  description: string;
}

export class StrategyGenerator {
  /**
   * Generate business strategy
   */
  generate(options: StrategyOptions): BusinessStrategy {
    const phases = this.generatePhases(options);
    const totalCost = phases.reduce((sum, phase) => sum + phase.cost, 0);
    const estimatedRevenue = this.estimateRevenue(options);
    const risks = this.identifyRisks(options);
    const successFactors = this.identifySuccessFactors(options);
    const kpis = this.defineKPIs(options);

    return {
      id: crypto.randomUUID(),
      type: options.businessType,
      category: options.category,
      phases,
      totalCost,
      estimatedRevenue,
      risks,
      successFactors,
      kpis,
      createdAt: Date.now(),
    };
  }

  /**
   * Generate strategy phases
   */
  private generatePhases(options: StrategyOptions): StrategyPhase[] {
    const phases: StrategyPhase[] = [];

    // Phase 1: Planning & Research
    phases.push({
      name: 'Planning & Research',
      duration: 14,
      tasks: [
        {
          id: crypto.randomUUID(),
          title: 'Market Research',
          description: 'Conduct detailed market research and competitor analysis',
          priority: 'high',
          estimatedHours: 20,
          dependencies: [],
          resources: ['Market research tools', 'Survey platform'],
        },
        {
          id: crypto.randomUUID(),
          title: 'Business Plan',
          description: 'Create comprehensive business plan',
          priority: 'high',
          estimatedHours: 16,
          dependencies: [],
          resources: ['Business plan template'],
        },
        {
          id: crypto.randomUUID(),
          title: 'Financial Projections',
          description: 'Develop financial projections and budget',
          priority: 'high',
          estimatedHours: 12,
          dependencies: [],
          resources: ['Financial modeling software'],
        },
      ],
      cost: options.budget * 0.05,
      milestones: [
        'Market research completed',
        'Business plan finalized',
        'Budget approved',
      ],
    });

    // Phase 2: Setup & Registration
    phases.push({
      name: 'Setup & Registration',
      duration: 21,
      tasks: [
        {
          id: crypto.randomUUID(),
          title: 'Business Registration',
          description: 'Register business entity and obtain licenses',
          priority: 'high',
          estimatedHours: 8,
          dependencies: [],
          resources: ['Legal advisor', 'Registration fees'],
        },
        {
          id: crypto.randomUUID(),
          title: 'Location Setup',
          description: 'Secure and setup business location',
          priority: 'high',
          estimatedHours: 40,
          dependencies: [],
          resources: ['Real estate agent', 'Contractors'],
        },
        {
          id: crypto.randomUUID(),
          title: 'Equipment & Inventory',
          description: 'Purchase equipment and initial inventory',
          priority: 'high',
          estimatedHours: 24,
          dependencies: [],
          resources: ['Suppliers', 'Equipment vendors'],
        },
      ],
      cost: options.budget * 0.40,
      milestones: [
        'Business registered',
        'Location secured',
        'Equipment installed',
      ],
    });

    // Phase 3: Marketing & Launch
    phases.push({
      name: 'Marketing & Launch',
      duration: 30,
      tasks: [
        {
          id: crypto.randomUUID(),
          title: 'Brand Development',
          description: 'Create brand identity and marketing materials',
          priority: 'high',
          estimatedHours: 20,
          dependencies: [],
          resources: ['Designer', 'Marketing agency'],
        },
        {
          id: crypto.randomUUID(),
          title: 'Digital Presence',
          description: 'Setup website and social media',
          priority: 'high',
          estimatedHours: 16,
          dependencies: [],
          resources: ['Web developer', 'Social media manager'],
        },
        {
          id: crypto.randomUUID(),
          title: 'Launch Campaign',
          description: 'Execute launch marketing campaign',
          priority: 'high',
          estimatedHours: 30,
          dependencies: [],
          resources: ['Marketing budget', 'Advertising platforms'],
        },
      ],
      cost: options.budget * 0.20,
      milestones: [
        'Brand identity completed',
        'Website launched',
        'Grand opening executed',
      ],
    });

    // Phase 4: Operations & Growth
    phases.push({
      name: 'Operations & Growth',
      duration: 90,
      tasks: [
        {
          id: crypto.randomUUID(),
          title: 'Staff Training',
          description: 'Train staff on operations and customer service',
          priority: 'high',
          estimatedHours: 40,
          dependencies: [],
          resources: ['Training materials', 'Trainers'],
        },
        {
          id: crypto.randomUUID(),
          title: 'Customer Acquisition',
          description: 'Focus on acquiring first customers',
          priority: 'high',
          estimatedHours: 80,
          dependencies: [],
          resources: ['Marketing budget', 'Sales team'],
        },
        {
          id: crypto.randomUUID(),
          title: 'Process Optimization',
          description: 'Optimize operations based on feedback',
          priority: 'medium',
          estimatedHours: 30,
          dependencies: [],
          resources: ['Analytics tools', 'Feedback system'],
        },
      ],
      cost: options.budget * 0.35,
      milestones: [
        'Staff fully trained',
        'First 100 customers acquired',
        'Break-even achieved',
      ],
    });

    return phases;
  }

  /**
   * Estimate revenue
   */
  private estimateRevenue(options: StrategyOptions): BusinessStrategy['estimatedRevenue'] {
    const baseMultiplier = options.businessType === 'evergreen' ? 1.2 : 0.8;
    const categoryMultipliers: Record<string, number> = {
      restaurant: 1.5,
      cafe: 1.3,
      retail: 1.0,
      service: 1.4,
      'event-vendor': 0.7,
    };

    const multiplier = categoryMultipliers[options.category] || 1.0;
    const monthlyBase = options.budget * 0.15 * baseMultiplier * multiplier;

    return {
      monthly: {
        min: Math.round(monthlyBase * 0.7),
        max: Math.round(monthlyBase * 1.5),
      },
      yearly: {
        min: Math.round(monthlyBase * 0.7 * 12),
        max: Math.round(monthlyBase * 1.5 * 12),
      },
    };
  }

  /**
   * Identify risks
   */
  private identifyRisks(options: StrategyOptions): Risk[] {
    const risks: Risk[] = [
      {
        category: 'financial',
        description: 'Initial capital may be insufficient',
        probability: 'medium',
        impact: 'high',
        mitigation: 'Maintain 20% budget buffer and secure backup funding',
      },
      {
        category: 'market',
        description: 'Market demand may be lower than expected',
        probability: 'medium',
        impact: 'high',
        mitigation: 'Conduct thorough market validation before launch',
      },
      {
        category: 'operational',
        description: 'Operational challenges during ramp-up',
        probability: 'high',
        impact: 'medium',
        mitigation: 'Implement robust training and process documentation',
      },
    ];

    if (options.businessType === 'cyclical') {
      risks.push({
        category: 'market',
        description: 'Seasonal revenue fluctuations',
        probability: 'high',
        impact: 'high',
        mitigation: 'Build cash reserves during peak season, diversify offerings',
      });
    }

    return risks;
  }

  /**
   * Identify success factors
   */
  private identifySuccessFactors(options: StrategyOptions): string[] {
    const factors = [
      'Strong market research and validation',
      'Adequate initial capital and cash reserves',
      'Clear value proposition and differentiation',
      'Effective marketing and customer acquisition',
      'Excellent customer service and experience',
      'Efficient operations and cost management',
      'Adaptability to market feedback',
    ];

    if (options.businessType === 'evergreen') {
      factors.push('Building recurring customer base');
      factors.push('Consistent quality and reliability');
    } else {
      factors.push('Maximizing revenue during peak season');
      factors.push('Managing cash flow during off-season');
    }

    return factors;
  }

  /**
   * Define KPIs
   */
  private defineKPIs(options: StrategyOptions): KPI[] {
    const kpis: KPI[] = [
      {
        name: 'Revenue',
        target: options.budget * 0.15,
        unit: 'currency',
        frequency: 'monthly',
        description: 'Monthly revenue target',
      },
      {
        name: 'Customer Acquisition',
        target: 50,
        unit: 'customers',
        frequency: 'monthly',
        description: 'New customers per month',
      },
      {
        name: 'Customer Retention',
        target: 70,
        unit: 'percentage',
        frequency: 'monthly',
        description: 'Percentage of returning customers',
      },
      {
        name: 'Profit Margin',
        target: 20,
        unit: 'percentage',
        frequency: 'monthly',
        description: 'Net profit margin',
      },
      {
        name: 'Customer Satisfaction',
        target: 4.5,
        unit: 'rating',
        frequency: 'weekly',
        description: 'Average customer rating (out of 5)',
      },
    ];

    if (options.businessType === 'cyclical') {
      kpis.push({
        name: 'Peak Season Revenue',
        target: options.budget * 0.30,
        unit: 'currency',
        frequency: 'monthly',
        description: 'Revenue during peak months',
      });
    }

    return kpis;
  }

  /**
   * Generate sales strategy
   */
  generateSalesStrategy(options: StrategyOptions): {
    channels: string[];
    tactics: string[];
    timeline: Array<{ week: number; activities: string[] }>;
  } {
    const channels = [
      'Direct sales',
      'Social media marketing',
      'Local partnerships',
      'Online advertising',
      'Word of mouth',
    ];

    const tactics = [
      'Launch promotion: 20% off for first 100 customers',
      'Referral program: Reward customers for referrals',
      'Social media contests and giveaways',
      'Local event sponsorships',
      'Email marketing campaigns',
      'Loyalty program for repeat customers',
    ];

    const timeline = [
      {
        week: 1,
        activities: [
          'Soft launch to friends and family',
          'Gather initial feedback',
          'Test operations',
        ],
      },
      {
        week: 2,
        activities: [
          'Grand opening event',
          'Launch social media campaigns',
          'Activate referral program',
        ],
      },
      {
        week: 4,
        activities: [
          'Analyze first month performance',
          'Adjust pricing if needed',
          'Expand marketing reach',
        ],
      },
      {
        week: 8,
        activities: [
          'Launch loyalty program',
          'Partner with local businesses',
          'Optimize operations based on data',
        ],
      },
    ];

    return { channels, tactics, timeline };
  }
}

// Made with Bob
