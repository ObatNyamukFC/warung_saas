/**
 * Opportunity Detail View Component
 * Displays comprehensive details of a selected opportunity
 */

'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  X,
  MapPin,
  Clock,
  DollarSign,
  Users,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Target,
  BarChart3,
  Lightbulb,
  Calendar,
  ArrowRight,
  Share2,
  Bookmark,
  ExternalLink,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { GapOpportunity } from './gap-opportunity-card';
import type { CommunityNeed } from './community-needs-card';

interface OpportunityDetailViewProps {
  opportunity?: GapOpportunity;
  need?: CommunityNeed;
  onClose: () => void;
  onStartBusiness?: (opportunity: GapOpportunity) => void;
  onReport?: (need: CommunityNeed) => void;
}

export function OpportunityDetailView({
  opportunity,
  need,
  onClose,
  onStartBusiness,
  onReport,
}: OpportunityDetailViewProps) {
  const [isSaved, setIsSaved] = React.useState(false);

  if (!opportunity && !need) return null;

  const isOpportunity = !!opportunity;
  const data = opportunity || need;

  if (!data) return null;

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
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="fixed inset-y-0 right-0 w-full max-w-2xl overflow-y-auto border-l bg-background shadow-lg">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-background p-4">
          <h2 className="text-xl font-semibold">
            {isOpportunity ? 'Opportunity Details' : 'Community Need Details'}
          </h2>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSaved(!isSaved)}
            >
              <Bookmark className={cn('h-5 w-5', isSaved && 'fill-current')} />
            </Button>
            <Button variant="ghost" size="icon">
              <Share2 className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="space-y-6 p-6">
          {/* Header */}
          <div>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-2xl font-bold">{data.title}</h3>
                <p className="mt-2 text-muted-foreground">{data.description}</p>
              </div>
              <div className="ml-4 text-right">
                <div className="text-4xl font-bold text-primary">
                  {data.opportunityScore}
                </div>
                <p className="text-sm text-muted-foreground">Score</p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <Badge variant="outline">{data.category}</Badge>
              {isOpportunity && opportunity && (
                <>
                  <Badge variant={opportunity.timeframe === 'immediate' ? 'destructive' : 'default'}>
                    {opportunity.timeframe.replace('-', ' ').toUpperCase()}
                  </Badge>
                  <Badge variant={opportunity.riskLevel === 'low' ? 'success' : 'warning'}>
                    Risk: {opportunity.riskLevel.toUpperCase()}
                  </Badge>
                </>
              )}
              {!isOpportunity && need && (
                <Badge variant={need.urgency === 'critical' ? 'destructive' : 'default'}>
                  {need.urgency.toUpperCase()}
                </Badge>
              )}
            </div>
          </div>

          {/* Location & Time */}
          <Card>
            <CardContent className="pt-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Location</p>
                    <p className="text-sm text-muted-foreground">{data.location}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDistance(data.distance)} away
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Last Updated</p>
                    <p className="text-sm text-muted-foreground">
                      {formatTimeAgo(data.lastUpdated)}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Gap Analysis */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                {isOpportunity ? 'Market Gap Analysis' : 'Demand Analysis'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-medium">
                    {isOpportunity ? 'Supply Gap' : 'Demand Intensity'}
                  </span>
                  <span className="font-semibold">
                    {isOpportunity && opportunity ? opportunity.gapPercentage : need?.demandIntensity}%
                  </span>
                </div>
                <Progress
                  value={isOpportunity && opportunity ? opportunity.gapPercentage : need?.demandIntensity}
                  className="h-3"
                />
              </div>

              {isOpportunity && opportunity && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-lg border p-3">
                    <p className="text-sm text-muted-foreground">Demand</p>
                    <p className="text-2xl font-bold">{opportunity.demandIntensity}%</p>
                  </div>
                  <div className="rounded-lg border p-3">
                    <p className="text-sm text-muted-foreground">Supply</p>
                    <p className="text-2xl font-bold">{opportunity.supplyCapacity}%</p>
                  </div>
                </div>
              )}

              {!isOpportunity && need && (
                <div className="rounded-lg border p-3">
                  <p className="text-sm text-muted-foreground">Supply Gap</p>
                  <p className="text-2xl font-bold">{need.supplyGap}%</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Key Metrics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Key Metrics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                {isOpportunity && opportunity && (
                  <>
                    <div className="rounded-lg border p-4">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <DollarSign className="h-5 w-5" />
                        <span className="text-sm">Estimated Revenue</span>
                      </div>
                      <p className="mt-2 text-2xl font-bold">{opportunity.estimatedRevenue}</p>
                    </div>
                    <div className="rounded-lg border p-4">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Target className="h-5 w-5" />
                        <span className="text-sm">Investment Required</span>
                      </div>
                      <p className="mt-2 text-2xl font-bold">{opportunity.investmentRequired}</p>
                    </div>
                    <div className="rounded-lg border p-4">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Users className="h-5 w-5" />
                        <span className="text-sm">Market Size</span>
                      </div>
                      <p className="mt-2 text-2xl font-bold">
                        {opportunity.affectedPeople.toLocaleString()}
                      </p>
                    </div>
                    <div className="rounded-lg border p-4">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <BarChart3 className="h-5 w-5" />
                        <span className="text-sm">Competition</span>
                      </div>
                      <Badge variant="outline" className="mt-2">
                        {opportunity.competition.toUpperCase()}
                      </Badge>
                    </div>
                  </>
                )}

                {!isOpportunity && need && (
                  <>
                    <div className="rounded-lg border p-4">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Users className="h-5 w-5" />
                        <span className="text-sm">Affected People</span>
                      </div>
                      <p className="mt-2 text-2xl font-bold">
                        {need.affectedPeople.toLocaleString()}
                      </p>
                    </div>
                    <div className="rounded-lg border p-4">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <CheckCircle className="h-5 w-5" />
                        <span className="text-sm">Reports</span>
                      </div>
                      <p className="mt-2 text-2xl font-bold">{need.reportCount}</p>
                    </div>
                    <div className="col-span-2 rounded-lg border p-4">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <AlertCircle className="h-5 w-5" />
                        <span className="text-sm">Verification Status</span>
                      </div>
                      <Badge variant="outline" className="mt-2">
                        {need.verificationStatus.toUpperCase()}
                      </Badge>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Recommendations */}
          {isOpportunity && opportunity && opportunity.recommendations.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5" />
                  Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {opportunity.recommendations.map((rec, index) => (
                    <li key={index} className="flex gap-3">
                      <CheckCircle className="h-5 w-5 flex-shrink-0 text-green-600 mt-0.5" />
                      <span className="text-sm">{rec}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Actions */}
          <div className="sticky bottom-0 border-t bg-background p-4">
            <div className="flex gap-3">
              {isOpportunity && opportunity && (
                <>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => window.open(`https://maps.google.com/?q=${data.location}`, '_blank')}
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    View on Map
                  </Button>
                  <Button
                    className="flex-1"
                    onClick={() => onStartBusiness?.(opportunity)}
                  >
                    Start Business
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </>
              )}

              {!isOpportunity && need && (
                <>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => window.open(`https://maps.google.com/?q=${data.location}`, '_blank')}
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    View on Map
                  </Button>
                  <Button
                    className="flex-1"
                    onClick={() => onReport?.(need)}
                  >
                    Report Update
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Made with Bob
