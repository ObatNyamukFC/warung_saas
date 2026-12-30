/**
 * Community Needs Card Component
 * Displays real-time community needs with urgency and demand intensity
 */

'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  Droplet,
  Utensils,
  Heart,
  Bus,
  GraduationCap,
  Zap,
  Wifi,
  Home,
  Shield,
  AlertTriangle,
  Users,
  MapPin,
  Clock,
  TrendingUp,
  CheckCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export type NeedCategory = 
  | 'water'
  | 'food'
  | 'healthcare'
  | 'transportation'
  | 'education'
  | 'energy'
  | 'communication'
  | 'shelter'
  | 'sanitation'
  | 'safety';

export type UrgencyLevel = 'critical' | 'high' | 'medium' | 'low';

export interface CommunityNeed {
  id: string;
  category: NeedCategory;
  title: string;
  description: string;
  location: string;
  distance: number; // meters
  urgency: UrgencyLevel;
  demandIntensity: number; // 0-100
  supplyGap: number; // 0-100
  affectedPeople: number;
  reportCount: number;
  lastUpdated: Date;
  verificationStatus: 'verified' | 'pending' | 'disputed';
  opportunityScore: number; // 0-100
}

interface CommunityNeedsCardProps {
  need: CommunityNeed;
  onViewDetails?: (need: CommunityNeed) => void;
  onReport?: (need: CommunityNeed) => void;
}

const categoryIcons: Record<NeedCategory, React.ComponentType<{ className?: string }>> = {
  water: Droplet,
  food: Utensils,
  healthcare: Heart,
  transportation: Bus,
  education: GraduationCap,
  energy: Zap,
  communication: Wifi,
  shelter: Home,
  sanitation: Droplet,
  safety: Shield,
};

const urgencyColors: Record<UrgencyLevel, string> = {
  critical: 'destructive',
  high: 'warning',
  medium: 'default',
  low: 'secondary',
};

const urgencyBgColors: Record<UrgencyLevel, string> = {
  critical: 'bg-red-100',
  high: 'bg-orange-100',
  medium: 'bg-yellow-100',
  low: 'bg-blue-100',
};

const urgencyTextColors: Record<UrgencyLevel, string> = {
  critical: 'text-red-600',
  high: 'text-orange-600',
  medium: 'text-yellow-600',
  low: 'text-blue-600',
};

export function CommunityNeedsCard({
  need,
  onViewDetails,
  onReport,
}: CommunityNeedsCardProps) {
  const Icon = categoryIcons[need.category];
  
  const formatDistance = (meters: number) => {
    if (meters < 1000) return `${meters}m`;
    return `${(meters / 1000).toFixed(1)}km`;
  };

  const formatTimeAgo = (date: Date) => {
    const now = Date.now();
    const diff = now - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div className={cn(
              'flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg',
              urgencyBgColors[need.urgency]
            )}>
              <Icon className={cn('h-6 w-6', urgencyTextColors[need.urgency])} />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <CardTitle className="text-lg">{need.title}</CardTitle>
                <Badge variant={urgencyColors[need.urgency] as any}>
                  {need.urgency.toUpperCase()}
                </Badge>
              </div>
              <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                {need.description}
              </p>
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Location & Time */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            <span>{need.location}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{formatTimeAgo(need.lastUpdated)}</span>
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="mb-1 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Demand Intensity</span>
              <span className="font-semibold">{need.demandIntensity}%</span>
            </div>
            <Progress value={need.demandIntensity} className="h-2" />
          </div>
          <div>
            <div className="mb-1 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Supply Gap</span>
              <span className="font-semibold">{need.supplyGap}%</span>
            </div>
            <Progress value={need.supplyGap} className="h-2" />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 rounded-lg border bg-muted/50 p-3">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span className="text-lg font-semibold">{need.affectedPeople}</span>
            </div>
            <p className="text-xs text-muted-foreground">Affected</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1">
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
              <span className="text-lg font-semibold">{need.reportCount}</span>
            </div>
            <p className="text-xs text-muted-foreground">Reports</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1">
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
              <span className="text-lg font-semibold">{need.opportunityScore}</span>
            </div>
            <p className="text-xs text-muted-foreground">Score</p>
          </div>
        </div>

        {/* Verification Status */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {need.verificationStatus === 'verified' && (
              <>
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span className="text-sm text-green-600">Verified</span>
              </>
            )}
            {need.verificationStatus === 'pending' && (
              <>
                <Clock className="h-4 w-4 text-yellow-600" />
                <span className="text-sm text-yellow-600">Pending Verification</span>
              </>
            )}
            {need.verificationStatus === 'disputed' && (
              <>
                <AlertTriangle className="h-4 w-4 text-orange-600" />
                <span className="text-sm text-orange-600">Disputed</span>
              </>
            )}
          </div>
          <span className="text-sm text-muted-foreground">
            {formatDistance(need.distance)} away
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => onViewDetails?.(need)}
          >
            View Details
          </Button>
          <Button
            className="flex-1"
            onClick={() => onReport?.(need)}
          >
            Report Update
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// Made with Bob
