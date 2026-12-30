/**
 * Opportunities Page
 * Displays community needs and gap-based business opportunities with hyper-local intelligence
 */

'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  TrendingUp,
  MapPin,
  Users,
  Zap,
  RefreshCw,
  Filter,
  Plus,
} from 'lucide-react';
import {
  OpportunitiesList,
  type OpportunitiesFilters,
} from '@/components/opportunities/opportunities-list';
import { OpportunityDetailView } from '@/components/opportunities/opportunity-detail-view';
import type { CommunityNeed } from '@/components/opportunities/community-needs-card';
import type { GapOpportunity } from '@/components/opportunities/gap-opportunity-card';

export default function OpportunitiesPage() {
  const [filters, setFilters] = React.useState<OpportunitiesFilters>({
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

  const [selectedOpportunity, setSelectedOpportunity] = React.useState<GapOpportunity | null>(null);
  const [selectedNeed, setSelectedNeed] = React.useState<CommunityNeed | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  // Mock data - In production, this would come from API/database
  const mockNeeds: CommunityNeed[] = [
    {
      id: '1',
      category: 'water',
      title: 'Clean Water Access Needed',
      description: 'Community lacks reliable access to clean drinking water. Current supply is contaminated and insufficient for 500+ families.',
      location: 'Kampung Baru, Jakarta Timur',
      distance: 2500,
      urgency: 'critical',
      demandIntensity: 95,
      supplyGap: 85,
      affectedPeople: 2500,
      reportCount: 47,
      lastUpdated: new Date(Date.now() - 3600000 * 2),
      verificationStatus: 'verified',
      opportunityScore: 92,
    },
    {
      id: '2',
      category: 'food',
      title: 'Fresh Produce Market Gap',
      description: 'No fresh vegetable vendors within 5km. Residents travel far for fresh produce.',
      location: 'Cikarang Industrial Area',
      distance: 8200,
      urgency: 'high',
      demandIntensity: 78,
      supplyGap: 72,
      affectedPeople: 15000,
      reportCount: 89,
      lastUpdated: new Date(Date.now() - 3600000 * 5),
      verificationStatus: 'verified',
      opportunityScore: 85,
    },
    {
      id: '3',
      category: 'healthcare',
      title: 'Medical Clinic Required',
      description: 'Nearest clinic is 12km away. Emergency cases face dangerous delays.',
      location: 'Desa Sukamaju, Bogor',
      distance: 15000,
      urgency: 'critical',
      demandIntensity: 88,
      supplyGap: 90,
      affectedPeople: 8000,
      reportCount: 156,
      lastUpdated: new Date(Date.now() - 3600000 * 1),
      verificationStatus: 'verified',
      opportunityScore: 94,
    },
  ];

  const mockOpportunities: GapOpportunity[] = [
    {
      id: '1',
      title: 'Water Purification & Delivery Service',
      description: 'Start a water purification and home delivery business serving underserved communities with contaminated water supply.',
      category: 'Water & Sanitation',
      location: 'Kampung Baru, Jakarta Timur',
      distance: 2500,
      gapPercentage: 85,
      demandIntensity: 95,
      supplyCapacity: 10,
      opportunityScore: 92,
      marketSize: '2,500 households',
      estimatedRevenue: 'Rp 50-80M/month',
      investmentRequired: 'Rp 150-200M',
      timeframe: 'immediate',
      riskLevel: 'medium',
      affectedPeople: 2500,
      competition: 'low',
      recommendations: [
        'Partner with local community leaders for trust building',
        'Start with small-scale pilot program (50 households)',
        'Implement subscription model with flexible payment options',
        'Obtain water quality certifications from health authorities',
      ],
      lastUpdated: new Date(Date.now() - 3600000 * 2),
    },
    {
      id: '2',
      title: 'Mobile Fresh Produce Market',
      description: 'Launch a mobile vegetable market serving industrial workers with fresh, affordable produce delivered to their doorstep.',
      category: 'Food & Nutrition',
      location: 'Cikarang Industrial Area',
      distance: 8200,
      gapPercentage: 72,
      demandIntensity: 78,
      supplyCapacity: 6,
      opportunityScore: 85,
      marketSize: '15,000 workers',
      estimatedRevenue: 'Rp 120-180M/month',
      investmentRequired: 'Rp 80-120M',
      timeframe: 'short-term',
      riskLevel: 'low',
      affectedPeople: 15000,
      competition: 'low',
      recommendations: [
        'Focus on factory shift timings for optimal sales',
        'Offer pre-order system via WhatsApp for convenience',
        'Source directly from farmers to reduce costs',
        'Accept digital payments for worker convenience',
      ],
      lastUpdated: new Date(Date.now() - 3600000 * 5),
    },
    {
      id: '3',
      title: 'Rural Healthcare Clinic',
      description: 'Establish a primary healthcare clinic providing basic medical services, emergency care, and telemedicine consultations.',
      category: 'Healthcare',
      location: 'Desa Sukamaju, Bogor',
      distance: 15000,
      gapPercentage: 90,
      demandIntensity: 88,
      supplyCapacity: 2,
      opportunityScore: 94,
      marketSize: '8,000 residents',
      estimatedRevenue: 'Rp 80-120M/month',
      investmentRequired: 'Rp 500-800M',
      timeframe: 'medium-term',
      riskLevel: 'medium',
      affectedPeople: 8000,
      competition: 'low',
      recommendations: [
        'Apply for government healthcare subsidies and grants',
        'Partner with urban hospitals for referral system',
        'Implement telemedicine for specialist consultations',
        'Offer community health insurance packages',
        'Train local health workers for sustainability',
      ],
      lastUpdated: new Date(Date.now() - 3600000 * 1),
    },
  ];

  const handleRefresh = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
  };

  const handleViewNeedDetails = (need: CommunityNeed) => {
    setSelectedNeed(need);
    setSelectedOpportunity(null);
  };

  const handleViewOpportunityDetails = (opportunity: GapOpportunity) => {
    setSelectedOpportunity(opportunity);
    setSelectedNeed(null);
  };

  const handleStartBusiness = (opportunity: GapOpportunity) => {
    // Navigate to strategy generator with pre-filled data
    console.log('Starting business for:', opportunity.title);
    // In production: router.push(`/strategy?opportunityId=${opportunity.id}`);
  };

  const handleReportNeed = (need: CommunityNeed) => {
    // Open report dialog
    console.log('Reporting update for:', need.title);
    // In production: open modal for community reporting
  };

  const totalOpportunities = mockNeeds.length + mockOpportunities.length;
  const highScoreCount = [...mockNeeds, ...mockOpportunities].filter(
    item => item.opportunityScore >= 80
  ).length;
  const criticalNeedsCount = mockNeeds.filter(need => need.urgency === 'critical').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Business Opportunities</h1>
        <p className="mt-2 text-muted-foreground">
          Discover high-potential business opportunities based on real-time community needs and market gaps
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Opportunities</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalOpportunities}</div>
            <p className="text-xs text-muted-foreground">
              {mockNeeds.length} needs + {mockOpportunities.length} gaps
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">High Score</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{highScoreCount}</div>
            <p className="text-xs text-muted-foreground">Score ≥ 80</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Critical Needs</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{criticalNeedsCount}</div>
            <p className="text-xs text-muted-foreground">Urgent attention required</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Nearby</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {[...mockNeeds, ...mockOpportunities].filter(item => item.distance < 10000).length}
            </div>
            <p className="text-xs text-muted-foreground">Within 10km</p>
          </CardContent>
        </Card>
      </div>

      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2">
          <Button onClick={handleRefresh} disabled={isLoading}>
            <RefreshCw className={`mr-2 h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh Data
          </Button>
          <Button variant="outline">
            <Plus className="mr-2 h-4 w-4" />
            Report Need
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline">
            Last updated: {new Date().toLocaleTimeString()}
          </Badge>
        </div>
      </div>

      {/* Opportunities List */}
      <OpportunitiesList
        needs={mockNeeds}
        opportunities={mockOpportunities}
        filters={filters}
        onFiltersChange={setFilters}
        onViewNeedDetails={handleViewNeedDetails}
        onReportNeed={handleReportNeed}
        onViewOpportunityDetails={handleViewOpportunityDetails}
        onStartBusiness={handleStartBusiness}
        isLoading={isLoading}
      />

      {/* Detail View */}
      {(selectedOpportunity || selectedNeed) && (
        <OpportunityDetailView
          opportunity={selectedOpportunity || undefined}
          need={selectedNeed || undefined}
          onClose={() => {
            setSelectedOpportunity(null);
            setSelectedNeed(null);
          }}
          onStartBusiness={handleStartBusiness}
          onReport={handleReportNeed}
        />
      )}
    </div>
  );
}

// Made with Bob
