/**
 * Opportunities List Component
 * Displays filterable list of both community needs and gap-based opportunities
 */

'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Search,
  Filter,
  SlidersHorizontal,
  MapPin,
  TrendingUp,
  Users,
  DollarSign,
  X,
} from 'lucide-react';
import { CommunityNeedsCard, type CommunityNeed } from './community-needs-card';
import { GapOpportunityCard, type GapOpportunity } from './gap-opportunity-card';
import { cn } from '@/lib/utils';

export interface OpportunitiesFilters {
  search: string;
  categories: string[];
  urgency: string[];
  timeframe: string[];
  riskLevel: string[];
  minScore: number;
  maxDistance: number;
  sortBy: 'score' | 'distance' | 'revenue' | 'updated';
  viewType: 'all' | 'needs' | 'gaps';
}

interface OpportunitiesListProps {
  needs: CommunityNeed[];
  opportunities: GapOpportunity[];
  filters: OpportunitiesFilters;
  onFiltersChange: (filters: OpportunitiesFilters) => void;
  onViewNeedDetails?: (need: CommunityNeed) => void;
  onReportNeed?: (need: CommunityNeed) => void;
  onViewOpportunityDetails?: (opportunity: GapOpportunity) => void;
  onStartBusiness?: (opportunity: GapOpportunity) => void;
  isLoading?: boolean;
}

const categories = [
  'Water & Sanitation',
  'Food & Nutrition',
  'Healthcare',
  'Education',
  'Transportation',
  'Energy',
  'Communication',
  'Housing',
  'Employment',
  'Safety & Security',
];

const urgencyLevels = ['critical', 'high', 'medium', 'low'];
const timeframes = ['immediate', 'short-term', 'medium-term', 'long-term'];
const riskLevels = ['low', 'medium', 'high'];

export function OpportunitiesList({
  needs,
  opportunities,
  filters,
  onFiltersChange,
  onViewNeedDetails,
  onReportNeed,
  onViewOpportunityDetails,
  onStartBusiness,
  isLoading = false,
}: OpportunitiesListProps) {
  const [showFilters, setShowFilters] = React.useState(false);

  // Filter and sort data
  const filteredNeeds = React.useMemo(() => {
    let filtered = needs;

    // Search filter
    if (filters.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(
        (need) =>
          need.title.toLowerCase().includes(search) ||
          need.description.toLowerCase().includes(search) ||
          need.category.toLowerCase().includes(search)
      );
    }

    // Category filter
    if (filters.categories.length > 0) {
      filtered = filtered.filter((need) => filters.categories.includes(need.category));
    }

    // Urgency filter
    if (filters.urgency.length > 0) {
      filtered = filtered.filter((need) => filters.urgency.includes(need.urgency));
    }

    // Score filter
    filtered = filtered.filter((need) => need.opportunityScore >= filters.minScore);

    // Distance filter
    filtered = filtered.filter((need) => need.distance <= filters.maxDistance);

    // Sort
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'score':
          return b.opportunityScore - a.opportunityScore;
        case 'distance':
          return a.distance - b.distance;
        case 'updated':
          return b.lastUpdated.getTime() - a.lastUpdated.getTime();
        default:
          return 0;
      }
    });

    return filtered;
  }, [needs, filters]);

  const filteredOpportunities = React.useMemo(() => {
    let filtered = opportunities;

    // Search filter
    if (filters.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(
        (opp) =>
          opp.title.toLowerCase().includes(search) ||
          opp.description.toLowerCase().includes(search) ||
          opp.category.toLowerCase().includes(search)
      );
    }

    // Category filter
    if (filters.categories.length > 0) {
      filtered = filtered.filter((opp) => filters.categories.includes(opp.category));
    }

    // Timeframe filter
    if (filters.timeframe.length > 0) {
      filtered = filtered.filter((opp) => filters.timeframe.includes(opp.timeframe));
    }

    // Risk level filter
    if (filters.riskLevel.length > 0) {
      filtered = filtered.filter((opp) => filters.riskLevel.includes(opp.riskLevel));
    }

    // Score filter
    filtered = filtered.filter((opp) => opp.opportunityScore >= filters.minScore);

    // Distance filter
    filtered = filtered.filter((opp) => opp.distance <= filters.maxDistance);

    // Sort
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'score':
          return b.opportunityScore - a.opportunityScore;
        case 'distance':
          return a.distance - b.distance;
        case 'revenue':
          return (
            parseFloat(b.estimatedRevenue.replace(/[^0-9.]/g, '')) -
            parseFloat(a.estimatedRevenue.replace(/[^0-9.]/g, ''))
          );
        case 'updated':
          return b.lastUpdated.getTime() - a.lastUpdated.getTime();
        default:
          return 0;
      }
    });

    return filtered;
  }, [opportunities, filters]);

  const toggleCategory = (category: string) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter((c) => c !== category)
      : [...filters.categories, category];
    onFiltersChange({ ...filters, categories: newCategories });
  };

  const toggleUrgency = (urgency: string) => {
    const newUrgency = filters.urgency.includes(urgency)
      ? filters.urgency.filter((u) => u !== urgency)
      : [...filters.urgency, urgency];
    onFiltersChange({ ...filters, urgency: newUrgency });
  };

  const toggleTimeframe = (timeframe: string) => {
    const newTimeframe = filters.timeframe.includes(timeframe)
      ? filters.timeframe.filter((t) => t !== timeframe)
      : [...filters.timeframe, timeframe];
    onFiltersChange({ ...filters, timeframe: newTimeframe });
  };

  const toggleRiskLevel = (risk: string) => {
    const newRisk = filters.riskLevel.includes(risk)
      ? filters.riskLevel.filter((r) => r !== risk)
      : [...filters.riskLevel, risk];
    onFiltersChange({ ...filters, riskLevel: newRisk });
  };

  const clearFilters = () => {
    onFiltersChange({
      search: '',
      categories: [],
      urgency: [],
      timeframe: [],
      riskLevel: [],
      minScore: 0,
      maxDistance: 50000,
      sortBy: 'score',
      viewType: 'all',
    });
  };

  const activeFiltersCount =
    filters.categories.length +
    filters.urgency.length +
    filters.timeframe.length +
    filters.riskLevel.length +
    (filters.minScore > 0 ? 1 : 0) +
    (filters.maxDistance < 50000 ? 1 : 0);

  const totalResults =
    filters.viewType === 'all'
      ? filteredNeeds.length + filteredOpportunities.length
      : filters.viewType === 'needs'
      ? filteredNeeds.length
      : filteredOpportunities.length;

  return (
    <div className="space-y-4">
      {/* Search and Filter Bar */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search opportunities..."
                value={filters.search}
                onChange={(e) => onFiltersChange({ ...filters, search: e.target.value })}
                className="pl-9"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={showFilters ? 'default' : 'outline'}
                onClick={() => setShowFilters(!showFilters)}
              >
                <SlidersHorizontal className="mr-2 h-4 w-4" />
                Filters
                {activeFiltersCount > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {activeFiltersCount}
                  </Badge>
                )}
              </Button>
              {activeFiltersCount > 0 && (
                <Button variant="ghost" onClick={clearFilters}>
                  <X className="mr-2 h-4 w-4" />
                  Clear
                </Button>
              )}
            </div>
          </div>

          {/* View Type Tabs */}
          <div className="mt-4 flex gap-2">
            <Button
              variant={filters.viewType === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onFiltersChange({ ...filters, viewType: 'all' })}
            >
              All ({filteredNeeds.length + filteredOpportunities.length})
            </Button>
            <Button
              variant={filters.viewType === 'needs' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onFiltersChange({ ...filters, viewType: 'needs' })}
            >
              Community Needs ({filteredNeeds.length})
            </Button>
            <Button
              variant={filters.viewType === 'gaps' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onFiltersChange({ ...filters, viewType: 'gaps' })}
            >
              Gap Opportunities ({filteredOpportunities.length})
            </Button>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <div className="mt-4 space-y-4 border-t pt-4">
              {/* Categories */}
              <div>
                <p className="mb-2 text-sm font-medium">Categories</p>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <Badge
                      key={category}
                      variant={filters.categories.includes(category) ? 'default' : 'outline'}
                      className="cursor-pointer"
                      onClick={() => toggleCategory(category)}
                    >
                      {category}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Urgency (for needs) */}
              {filters.viewType !== 'gaps' && (
                <div>
                  <p className="mb-2 text-sm font-medium">Urgency</p>
                  <div className="flex flex-wrap gap-2">
                    {urgencyLevels.map((urgency) => (
                      <Badge
                        key={urgency}
                        variant={filters.urgency.includes(urgency) ? 'default' : 'outline'}
                        className="cursor-pointer"
                        onClick={() => toggleUrgency(urgency)}
                      >
                        {urgency.toUpperCase()}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Timeframe (for opportunities) */}
              {filters.viewType !== 'needs' && (
                <div>
                  <p className="mb-2 text-sm font-medium">Timeframe</p>
                  <div className="flex flex-wrap gap-2">
                    {timeframes.map((timeframe) => (
                      <Badge
                        key={timeframe}
                        variant={filters.timeframe.includes(timeframe) ? 'default' : 'outline'}
                        className="cursor-pointer"
                        onClick={() => toggleTimeframe(timeframe)}
                      >
                        {timeframe.replace('-', ' ').toUpperCase()}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Risk Level (for opportunities) */}
              {filters.viewType !== 'needs' && (
                <div>
                  <p className="mb-2 text-sm font-medium">Risk Level</p>
                  <div className="flex flex-wrap gap-2">
                    {riskLevels.map((risk) => (
                      <Badge
                        key={risk}
                        variant={filters.riskLevel.includes(risk) ? 'default' : 'outline'}
                        className="cursor-pointer"
                        onClick={() => toggleRiskLevel(risk)}
                      >
                        {risk.toUpperCase()}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Score and Distance */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Min Score: {filters.minScore}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={filters.minScore}
                    onChange={(e) =>
                      onFiltersChange({ ...filters, minScore: parseInt(e.target.value) })
                    }
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Max Distance: {(filters.maxDistance / 1000).toFixed(1)}km
                  </label>
                  <input
                    type="range"
                    min="1000"
                    max="50000"
                    step="1000"
                    value={filters.maxDistance}
                    onChange={(e) =>
                      onFiltersChange({ ...filters, maxDistance: parseInt(e.target.value) })
                    }
                    className="w-full"
                  />
                </div>
              </div>

              {/* Sort By */}
              <div>
                <p className="mb-2 text-sm font-medium">Sort By</p>
                <div className="flex flex-wrap gap-2">
                  {['score', 'distance', 'revenue', 'updated'].map((sort) => (
                    <Badge
                      key={sort}
                      variant={filters.sortBy === sort ? 'default' : 'outline'}
                      className="cursor-pointer"
                      onClick={() =>
                        onFiltersChange({ ...filters, sortBy: sort as any })
                      }
                    >
                      {sort === 'score' && <TrendingUp className="mr-1 h-3 w-3" />}
                      {sort === 'distance' && <MapPin className="mr-1 h-3 w-3" />}
                      {sort === 'revenue' && <DollarSign className="mr-1 h-3 w-3" />}
                      {sort.charAt(0).toUpperCase() + sort.slice(1)}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Results Summary */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {isLoading ? 'Loading...' : `${totalResults} opportunities found`}
        </p>
      </div>

      {/* Opportunities Grid */}
      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="h-96 animate-pulse bg-muted" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Community Needs */}
          {(filters.viewType === 'all' || filters.viewType === 'needs') &&
            filteredNeeds.map((need) => (
              <CommunityNeedsCard
                key={need.id}
                need={need}
                onViewDetails={onViewNeedDetails}
                onReport={onReportNeed}
              />
            ))}

          {/* Gap Opportunities */}
          {(filters.viewType === 'all' || filters.viewType === 'gaps') &&
            filteredOpportunities.map((opportunity) => (
              <GapOpportunityCard
                key={opportunity.id}
                opportunity={opportunity}
                onViewDetails={onViewOpportunityDetails}
                onStartBusiness={onStartBusiness}
              />
            ))}
        </div>
      )}

      {/* Empty State */}
      {!isLoading && totalResults === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Filter className="mb-4 h-12 w-12 text-muted-foreground" />
            <p className="mb-2 text-lg font-medium">No opportunities found</p>
            <p className="mb-4 text-sm text-muted-foreground">
              Try adjusting your filters or search criteria
            </p>
            <Button onClick={clearFilters}>Clear Filters</Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

// Made with Bob
