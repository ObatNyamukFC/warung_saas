/**
 * Strategy Template Selector Component
 * Allows users to select pre-built business strategy templates
 */

'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Store,
  Wrench,
  Calendar,
  ShoppingBag,
  Utensils,
  Camera,
  Truck,
  Laptop,
  Check,
  ArrowRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export type BusinessType = 
  | 'cyclical'
  | 'evergreen'
  | 'service'
  | 'product'
  | 'food'
  | 'retail'
  | 'tech'
  | 'logistics';

export interface StrategyTemplate {
  id: string;
  name: string;
  type: BusinessType;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  features: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  timeToLaunch: string;
  estimatedInvestment: string;
  examples: string[];
}

interface TemplateSelectorProps {
  onSelectTemplate: (template: StrategyTemplate) => void;
  selectedTemplate?: StrategyTemplate;
}

const templates: StrategyTemplate[] = [
  {
    id: 'cyclical-seasonal',
    name: 'Cyclical/Seasonal Business',
    type: 'cyclical',
    description: 'Event-based or seasonal business opportunities that peak during specific times',
    icon: Calendar,
    features: [
      'Event calendar planning',
      'Seasonal demand forecasting',
      'Inventory management for peaks',
      'Off-season strategy',
      'Quick setup & teardown',
    ],
    difficulty: 'intermediate',
    timeToLaunch: '2-4 weeks',
    estimatedInvestment: 'Rp 10-50M',
    examples: ['Festival vendors', 'Holiday decorations', 'Seasonal produce', 'Event catering'],
  },
  {
    id: 'evergreen-stable',
    name: 'Evergreen Business',
    type: 'evergreen',
    description: 'Stable, year-round businesses with consistent demand',
    icon: Store,
    features: [
      'Consistent revenue model',
      'Long-term customer relationships',
      'Scalable operations',
      'Brand building focus',
      'Recurring revenue streams',
    ],
    difficulty: 'beginner',
    timeToLaunch: '1-3 months',
    estimatedInvestment: 'Rp 50-200M',
    examples: ['Restaurants', 'Laundry services', 'Grocery stores', 'Barbershops'],
  },
  {
    id: 'service-based',
    name: 'Service Business',
    type: 'service',
    description: 'Skill-based businesses providing services to customers',
    icon: Wrench,
    features: [
      'Low inventory requirements',
      'Skill-based pricing',
      'Flexible scheduling',
      'Client relationship management',
      'Portfolio building',
    ],
    difficulty: 'beginner',
    timeToLaunch: '1-2 weeks',
    estimatedInvestment: 'Rp 5-30M',
    examples: ['Repair services', 'Photography', 'Consulting', 'Home cleaning'],
  },
  {
    id: 'product-retail',
    name: 'Product/Retail Business',
    type: 'product',
    description: 'Selling physical products through retail or e-commerce',
    icon: ShoppingBag,
    features: [
      'Inventory management',
      'Supplier relationships',
      'Multi-channel sales',
      'Product lifecycle planning',
      'Quality control',
    ],
    difficulty: 'intermediate',
    timeToLaunch: '1-2 months',
    estimatedInvestment: 'Rp 30-150M',
    examples: ['Clothing store', 'Electronics shop', 'Bookstore', 'Handicrafts'],
  },
  {
    id: 'food-beverage',
    name: 'Food & Beverage',
    type: 'food',
    description: 'Restaurant, cafe, or food delivery business',
    icon: Utensils,
    features: [
      'Menu engineering',
      'Food safety compliance',
      'Kitchen operations',
      'Delivery logistics',
      'Customer experience design',
    ],
    difficulty: 'advanced',
    timeToLaunch: '2-4 months',
    estimatedInvestment: 'Rp 100-500M',
    examples: ['Restaurant', 'Cafe', 'Food truck', 'Cloud kitchen'],
  },
  {
    id: 'creative-media',
    name: 'Creative & Media',
    type: 'service',
    description: 'Creative services and content production',
    icon: Camera,
    features: [
      'Portfolio showcase',
      'Project-based pricing',
      'Client acquisition',
      'Creative workflow',
      'Equipment management',
    ],
    difficulty: 'intermediate',
    timeToLaunch: '2-4 weeks',
    estimatedInvestment: 'Rp 20-80M',
    examples: ['Photography studio', 'Video production', 'Graphic design', 'Content creation'],
  },
  {
    id: 'logistics-delivery',
    name: 'Logistics & Delivery',
    type: 'logistics',
    description: 'Transportation and delivery services',
    icon: Truck,
    features: [
      'Route optimization',
      'Fleet management',
      'Real-time tracking',
      'Driver management',
      'Pricing calculator',
    ],
    difficulty: 'advanced',
    timeToLaunch: '1-2 months',
    estimatedInvestment: 'Rp 50-300M',
    examples: ['Courier service', 'Moving company', 'Food delivery', 'Logistics partner'],
  },
  {
    id: 'tech-digital',
    name: 'Tech & Digital Services',
    type: 'tech',
    description: 'Technology-based services and digital products',
    icon: Laptop,
    features: [
      'Digital product development',
      'Subscription models',
      'Online marketing',
      'Customer support automation',
      'Analytics & optimization',
    ],
    difficulty: 'advanced',
    timeToLaunch: '2-6 months',
    estimatedInvestment: 'Rp 20-100M',
    examples: ['SaaS product', 'Mobile app', 'Web development', 'Digital marketing'],
  },
];

const difficultyColors = {
  beginner: 'bg-green-100 text-green-800',
  intermediate: 'bg-yellow-100 text-yellow-800',
  advanced: 'bg-red-100 text-red-800',
};

export function TemplateSelector({ onSelectTemplate, selectedTemplate }: TemplateSelectorProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Choose Your Business Template</h2>
        <p className="mt-2 text-muted-foreground">
          Select a template that best matches your business idea. Each template includes proven strategies and frameworks.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {templates.map((template) => {
          const Icon = template.icon;
          const isSelected = selectedTemplate?.id === template.id;

          return (
            <Card
              key={template.id}
              className={cn(
                'group cursor-pointer transition-all hover:shadow-lg',
                isSelected && 'border-primary ring-2 ring-primary'
              )}
              onClick={() => onSelectTemplate(template)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-primary/10 p-2">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    {isSelected && (
                      <div className="rounded-full bg-primary p-1">
                        <Check className="h-4 w-4 text-primary-foreground" />
                      </div>
                    )}
                  </div>
                  <Badge className={difficultyColors[template.difficulty]}>
                    {template.difficulty}
                  </Badge>
                </div>
                <CardTitle className="mt-4">{template.name}</CardTitle>
                <CardDescription>{template.description}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Key Metrics */}
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-muted-foreground">Time to Launch</p>
                    <p className="font-medium">{template.timeToLaunch}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Investment</p>
                    <p className="font-medium">{template.estimatedInvestment}</p>
                  </div>
                </div>

                {/* Features */}
                <div>
                  <p className="mb-2 text-sm font-medium">Key Features:</p>
                  <ul className="space-y-1">
                    {template.features.slice(0, 3).map((feature, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <Check className="h-4 w-4 flex-shrink-0 text-green-600 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Examples */}
                <div>
                  <p className="mb-2 text-sm font-medium">Examples:</p>
                  <div className="flex flex-wrap gap-1">
                    {template.examples.slice(0, 3).map((example, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {example}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                <Button
                  className="w-full"
                  variant={isSelected ? 'default' : 'outline'}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectTemplate(template);
                  }}
                >
                  {isSelected ? 'Selected' : 'Select Template'}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {selectedTemplate && (
        <Card className="border-primary bg-primary/5">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Selected Template:</p>
                <p className="text-lg font-bold">{selectedTemplate.name}</p>
              </div>
              <Button size="lg">
                Continue with Template
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

// Made with Bob
