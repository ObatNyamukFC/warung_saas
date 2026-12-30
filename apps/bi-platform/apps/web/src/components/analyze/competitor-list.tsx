/**
 * Competitor List Component
 * Displays list of competitors with details and analysis
 */

'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Store,
  MapPin,
  Star,
  DollarSign,
  Users,
  TrendingUp,
  ExternalLink,
  MoreVertical,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export interface Competitor {
  id: string;
  name: string;
  type: string;
  address: string;
  distance: number;
  rating: number;
  priceLevel: number;
  estimatedRevenue?: string;
  customerBase?: string;
  strengths: string[];
  weaknesses: string[];
  position: [number, number];
}

interface CompetitorListProps {
  competitors: Competitor[];
  onCompetitorClick?: (competitor: Competitor) => void;
  onViewOnMap?: (competitor: Competitor) => void;
}

export function CompetitorList({
  competitors,
  onCompetitorClick,
  onViewOnMap,
}: CompetitorListProps) {
  const getPriceLevelDisplay = (level: number) => {
    return '$'.repeat(level);
  };

  const getThreatLevel = (competitor: Competitor) => {
    // Simple threat calculation based on rating, distance, and price
    const ratingScore = competitor.rating / 5;
    const distanceScore = Math.max(0, 1 - competitor.distance / 2000);
    const threat = (ratingScore + distanceScore) / 2;

    if (threat > 0.7) return { level: 'High', color: 'destructive' };
    if (threat > 0.4) return { level: 'Medium', color: 'warning' };
    return { level: 'Low', color: 'success' };
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Store className="h-5 w-5" />
          Competitors ({competitors.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {competitors.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Store className="mb-4 h-12 w-12 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                No competitors found in this area
              </p>
            </div>
          ) : (
            competitors.map((competitor) => {
              const threat = getThreatLevel(competitor);
              return (
                <div
                  key={competitor.id}
                  className="group cursor-pointer rounded-lg border p-4 transition-colors hover:bg-accent"
                  onClick={() => onCompetitorClick?.(competitor)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                          <Store className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold">{competitor.name}</h4>
                            <Badge variant="outline" className="text-xs">
                              {competitor.type}
                            </Badge>
                          </div>
                          <div className="mt-1 flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              <span>{competitor.distance}m away</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <span>{competitor.rating.toFixed(1)}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <DollarSign className="h-3 w-3" />
                              <span>{getPriceLevelDisplay(competitor.priceLevel)}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        {competitor.estimatedRevenue && (
                          <div className="flex items-center gap-2 text-sm">
                            <TrendingUp className="h-4 w-4 text-muted-foreground" />
                            <span className="text-muted-foreground">Revenue:</span>
                            <span className="font-medium">{competitor.estimatedRevenue}</span>
                          </div>
                        )}
                        {competitor.customerBase && (
                          <div className="flex items-center gap-2 text-sm">
                            <Users className="h-4 w-4 text-muted-foreground" />
                            <span className="text-muted-foreground">Customers:</span>
                            <span className="font-medium">{competitor.customerBase}</span>
                          </div>
                        )}
                      </div>

                      {(competitor.strengths.length > 0 || competitor.weaknesses.length > 0) && (
                        <div className="mt-3 space-y-2">
                          {competitor.strengths.length > 0 && (
                            <div>
                              <p className="text-xs font-medium text-green-600">Strengths:</p>
                              <div className="mt-1 flex flex-wrap gap-1">
                                {competitor.strengths.map((strength, index) => (
                                  <Badge key={index} variant="outline" className="text-xs">
                                    {strength}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}
                          {competitor.weaknesses.length > 0 && (
                            <div>
                              <p className="text-xs font-medium text-orange-600">Weaknesses:</p>
                              <div className="mt-1 flex flex-wrap gap-1">
                                {competitor.weaknesses.map((weakness, index) => (
                                  <Badge key={index} variant="outline" className="text-xs">
                                    {weakness}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      <div className="mt-3 flex items-center gap-2">
                        <Badge
                          variant={threat.color as any}
                          className="text-xs"
                        >
                          {threat.level} Threat
                        </Badge>
                        <p className="text-xs text-muted-foreground">{competitor.address}</p>
                      </div>
                    </div>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="opacity-0 group-hover:opacity-100"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => onViewOnMap?.(competitor)}>
                          <MapPin className="mr-2 h-4 w-4" />
                          View on Map
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <ExternalLink className="mr-2 h-4 w-4" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <TrendingUp className="mr-2 h-4 w-4" />
                          Compare
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </CardContent>
    </Card>
  );
}

// Made with Bob
