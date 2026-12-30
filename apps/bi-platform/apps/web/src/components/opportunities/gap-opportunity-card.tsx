/**
 * Gap-Based Opportunity Card Component
 * Displays opportunities identified from demand-supply gap analysis
 */

'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  TrendingUp,
  DollarSign,
  Users,
  MapPin,
  Clock,
  Target,
  AlertCircle,
  CheckCircle,
  Zap,
  BarChart3,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export interface GapOpportunity {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  distance: number;
  gapPercentage: number; // 0-100
  demandIntensity: number; // 0-100
  supplyCapacity: number; // 0-100
  opportunityScore: number; // 0-100
  marketSize: string;
  estimatedRevenue: string;
  investmentRequired: string;
  timeframe: 'immediate' | 'short-term' | 'medium-term' | 'long-term';
  riskLevel: 'low' | 'medium' | 'high';
  affectedPeople: number;
  competition: 'low' | 'medium' | 'high';
  recommendations: string[];
  lastUpdated: Date;
}

interface GapOpportunityCardProps {
  opportunity: GapOpportunity;
  onViewDetails?: (opportunity: GapOpportunity) => void;
  onStartBusiness?: (opportunity: GapOpportunity) => void;
}

const timeframeColors: Record<string, string> = {
  immediate: 'destructive',
  'short-term': 'warning',
  'medium-term': 'default',
  'long-term': 'secondary',
};

const riskColors: Record<string, string> = {
  low: 'success',
  medium: 'warning',
  high: 'destructive',
};

const competitionColors: Record<string, string> = {
  low: 'success',
  medium: 'warning',
  high: 'destructive',
};

export function GapOpportunityCard({
  opportunity,
  onViewDetails,
  onStartBusiness,
}: GapOpportunityCardProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-orange-600';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Poor';
  };

  const formatDistance = (meters: number) => {
    if (meters < 1000) return `${meters}m`;
    return `${(meters / 1000).toFixed(1)}km`;
  };

  const formatTimeAgo = (date: Date) => {
    const now = Date.now();
    const diff = now - date.getTime();
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <CardTitle className="text-lg">{opportunity.title}</CardTitle>
              <Badge variant={timeframeColors[opportunity.timeframe] as any}>
                {opportunity.timeframe.replace('-', ' ').toUpperCase()}
              </Badge>
            </div>
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
              {opportunity.description}
            </p>
          </div>
          <div className="ml-4 text-right">
            <div className={cn('text-3xl font-bold', getScoreColor(opportunity.opportunityScore))}>
              {opportunity.opportunityScore}
            </div>
            <p className="text-xs text-muted-foreground">{getScoreLabel(opportunity.opportunityScore)}</p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Location & Category */}
        <div className="flex items-center gap-4 text-sm">
          <Badge variant="outline">{opportunity.category}</Badge>
          <div className="flex items-center gap-1 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{opportunity.location}</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{formatTimeAgo(opportunity.lastUpdated)}</span>
          </div>
        </div>

        {/* Gap Analysis */}
        <div className="space-y-2 rounded-lg border bg-muted/50 p-3">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">Supply Gap</span>
            <span className="text-destructive font-semibold">{opportunity.gapPercentage}%</span>
          </div>
          <Progress value={opportunity.gapPercentage} className="h-2" />
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <span className="text-muted-foreground">Demand: </span>
              <span className="font-medium">{opportunity.demandIntensity}%</span>
            </div>
            <div>
              <span className="text-muted-foreground">Supply: </span>
              <span className="font-medium">{opportunity.supplyCapacity}%</span>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg border p-3">
            <div className="flex items-center gap-2 text-muted-foreground">
              <DollarSign className="h-4 w-4" />
              <span className="text-xs">Est. Revenue</span>
            </div>
            <p className="mt-1 font-semibold">{opportunity.estimatedRevenue}</p>
          </div>
          <div className="rounded-lg border p-3">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Target className="h-4 w-4" />
              <span className="text-xs">Investment</span>
            </div>
            <p className="mt-1 font-semibold">{opportunity.investmentRequired}</p>
          </div>
          <div className="rounded-lg border p-3">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users className="h-4 w-4" />
              <span className="text-xs">Market Size</span>
            </div>
            <p className="mt-1 font-semibold">{opportunity.affectedPeople.toLocaleString()}</p>
          </div>
          <div className="rounded-lg border p-3">
            <div className="flex items-center gap-2 text-muted-foreground">
              <BarChart3 className="h-4 w-4" />
              <span className="text-xs">Competition</span>
            </div>
            <Badge variant={competitionColors[opportunity.competition] as any} className="mt-1">
              {opportunity.competition.toUpperCase()}
            </Badge>
          </div>
        </div>

        {/* Risk Assessment */}
        <div className="flex items-center justify-between rounded-lg border p-3">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">Risk Level</span>
          </div>
          <Badge variant={riskColors[opportunity.riskLevel] as any}>
            {opportunity.riskLevel.toUpperCase()}
          </Badge>
        </div>

        {/* Top Recommendations */}
        {opportunity.recommendations.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm font-medium">Top Recommendations:</p>
            <ul className="space-y-1">
              {opportunity.recommendations.slice(0, 2).map((rec, index) => (
                <li key={index} className="flex gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 flex-shrink-0 text-green-600 mt-0.5" />
                  <span className="text-muted-foreground">{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => onViewDetails?.(opportunity)}
          >
            View Details
          </Button>
          <Button
            className="flex-1"
            onClick={() => onStartBusiness?.(opportunity)}
          >
            <Zap className="mr-2 h-4 w-4" />
            Start Business
          </Button>
        </div>

        {/* Distance Badge */}
        <div className="text-center text-xs text-muted-foreground">
          {formatDistance(opportunity.distance)} from your location
        </div>
      </CardContent>
    </Card>
  );
}

// Made with Bob
