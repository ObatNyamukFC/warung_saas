/**
 * Market Analysis Page
 * Main page for creating and viewing market analyses
 */

'use client';

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Button } from '@/components/ui/button';
import { InteractiveMap, type MapMarker, type MapArea } from '@/components/maps/interactive-map';
import { AnalysisWizard } from '@/components/analyze/analysis-wizard';
import { CompetitorList, type Competitor } from '@/components/analyze/competitor-list';
import { AnalysisResults, type AnalysisResult } from '@/components/analyze/analysis-results';
import { Plus, List, Map as MapIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

type ViewMode = 'list' | 'map' | 'wizard' | 'results';

// Mock data
const mockCompetitors: Competitor[] = [
  {
    id: '1',
    name: 'Starbucks Coffee',
    type: 'Coffee Shop',
    address: 'Jl. Sudirman No. 123',
    distance: 250,
    rating: 4.5,
    priceLevel: 3,
    estimatedRevenue: '$50k-100k/month',
    customerBase: '500-1000/day',
    strengths: ['Brand Recognition', 'Prime Location', 'Consistent Quality'],
    weaknesses: ['High Prices', 'Limited Seating'],
    position: [-6.2088, 106.8456],
  },
  {
    id: '2',
    name: 'Local Coffee House',
    type: 'Coffee Shop',
    address: 'Jl. Thamrin No. 45',
    distance: 450,
    rating: 4.2,
    priceLevel: 2,
    estimatedRevenue: '$20k-40k/month',
    customerBase: '200-400/day',
    strengths: ['Affordable Prices', 'Cozy Atmosphere', 'Local Favorite'],
    weaknesses: ['Limited Menu', 'Inconsistent Service'],
    position: [-6.2098, 106.8466],
  },
  {
    id: '3',
    name: 'Coffee Bean & Tea Leaf',
    type: 'Coffee Shop',
    address: 'Jl. MH Thamrin No. 78',
    distance: 680,
    rating: 4.3,
    priceLevel: 3,
    estimatedRevenue: '$40k-80k/month',
    customerBase: '400-800/day',
    strengths: ['Wide Menu', 'Good Ambiance', 'Loyalty Program'],
    weaknesses: ['Crowded', 'Slow Service'],
    position: [-6.2078, 106.8446],
  },
];

const mockAnalysisResult: AnalysisResult = {
  id: '1',
  location: 'Sudirman Business District, Jakarta',
  date: new Date(),
  viabilityScore: 78,
  marketSize: 'Large',
  competition: 'high',
  demographics: {
    population: 125000,
    medianAge: 32,
    medianIncome: '$45,000/year',
    education: 'Bachelor\'s Degree',
  },
  traffic: {
    footTraffic: 'high',
    vehicleTraffic: 'high',
    accessibility: 85,
  },
  opportunities: 12,
  threats: 5,
  recommendations: [
    'Focus on unique value proposition to differentiate from established competitors',
    'Target young professionals (25-35) with premium offerings',
    'Consider extended hours (6 AM - 10 PM) to capture morning and evening traffic',
    'Implement loyalty program to compete with established chains',
    'Leverage digital marketing and delivery services for wider reach',
  ],
};

export default function AnalyzePage() {
  const [viewMode, setViewMode] = React.useState<ViewMode>('list');
  const [selectedCompetitor, setSelectedCompetitor] = React.useState<Competitor | null>(null);
  const [mapMarkers, setMapMarkers] = React.useState<MapMarker[]>([]);
  const [mapAreas, setMapAreas] = React.useState<MapArea[]>([]);

  React.useEffect(() => {
    // Convert competitors to map markers
    const markers: MapMarker[] = mockCompetitors.map((comp) => ({
      id: comp.id,
      position: comp.position,
      title: comp.name,
      description: `${comp.type} - ${comp.distance}m away`,
      type: 'competitor',
    }));
    setMapMarkers(markers);

    // Add analysis area
    setMapAreas([
      {
        id: 'analysis-area',
        center: [-6.2088, 106.8456],
        radius: 1000,
        color: 'blue',
        label: 'Analysis Area (1km radius)',
      },
    ]);
  }, []);

  const handleWizardComplete = (data: any) => {
    console.log('Analysis data:', data);
    setViewMode('results');
  };

  const handleWizardCancel = () => {
    setViewMode('list');
  };

  const handleCompetitorClick = (competitor: Competitor) => {
    setSelectedCompetitor(competitor);
    setViewMode('map');
  };

  const handleViewOnMap = (competitor: Competitor) => {
    setSelectedCompetitor(competitor);
    setViewMode('map');
  };

  return (
    <DashboardLayout
      title="Market Analysis"
      description="Analyze market opportunities and competition in your target area"
    >
      <div className="space-y-6">
        {/* Action Bar */}
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <Button
              variant={viewMode === 'list' ? 'default' : 'outline'}
              onClick={() => setViewMode('list')}
            >
              <List className="mr-2 h-4 w-4" />
              List View
            </Button>
            <Button
              variant={viewMode === 'map' ? 'default' : 'outline'}
              onClick={() => setViewMode('map')}
            >
              <MapIcon className="mr-2 h-4 w-4" />
              Map View
            </Button>
          </div>
          <Button onClick={() => setViewMode('wizard')}>
            <Plus className="mr-2 h-4 w-4" />
            New Analysis
          </Button>
        </div>

        {/* Content */}
        {viewMode === 'wizard' && (
          <AnalysisWizard
            onComplete={handleWizardComplete}
            onCancel={handleWizardCancel}
          />
        )}

        {viewMode === 'results' && (
          <AnalysisResults result={mockAnalysisResult} />
        )}

        {viewMode === 'list' && (
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <CompetitorList
                competitors={mockCompetitors}
                onCompetitorClick={handleCompetitorClick}
                onViewOnMap={handleViewOnMap}
              />
            </div>
            <div>
              <InteractiveMap
                markers={mapMarkers}
                areas={mapAreas}
                height="600px"
                showControls={false}
              />
            </div>
          </div>
        )}

        {viewMode === 'map' && (
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <InteractiveMap
                markers={mapMarkers}
                areas={mapAreas}
                height="700px"
                onMarkerClick={(marker) => {
                  const competitor = mockCompetitors.find((c) => c.id === marker.id);
                  if (competitor) setSelectedCompetitor(competitor);
                }}
              />
            </div>
            <div>
              {selectedCompetitor ? (
                <CompetitorList
                  competitors={[selectedCompetitor]}
                  onCompetitorClick={handleCompetitorClick}
                />
              ) : (
                <CompetitorList
                  competitors={mockCompetitors}
                  onCompetitorClick={handleCompetitorClick}
                  onViewOnMap={handleViewOnMap}
                />
              )}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

// Made with Bob
