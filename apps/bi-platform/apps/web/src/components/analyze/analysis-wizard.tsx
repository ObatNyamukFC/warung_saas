/**
 * Analysis Wizard Component
 * Step-by-step wizard for creating market analysis
 */

'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import {
  MapPin,
  Target,
  TrendingUp,
  CheckCircle,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';

interface WizardStep {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const steps: WizardStep[] = [
  {
    id: 'location',
    title: 'Select Location',
    description: 'Choose the area you want to analyze',
    icon: MapPin,
  },
  {
    id: 'criteria',
    title: 'Analysis Criteria',
    description: 'Define what you want to analyze',
    icon: Target,
  },
  {
    id: 'parameters',
    title: 'Parameters',
    description: 'Set analysis parameters',
    icon: TrendingUp,
  },
  {
    id: 'review',
    title: 'Review & Start',
    description: 'Review and start analysis',
    icon: CheckCircle,
  },
];

interface AnalysisWizardProps {
  onComplete: (data: any) => void;
  onCancel: () => void;
}

export function AnalysisWizard({ onComplete, onCancel }: AnalysisWizardProps) {
  const [currentStep, setCurrentStep] = React.useState(0);
  const [formData, setFormData] = React.useState({
    location: {
      address: '',
      lat: 0,
      lng: 0,
      radius: 1000,
    },
    criteria: {
      businessType: '',
      targetAudience: '',
      priceRange: '',
    },
    parameters: {
      competitorAnalysis: true,
      demographicAnalysis: true,
      trafficAnalysis: true,
      seasonalAnalysis: false,
    },
  });

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(formData);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const updateFormData = (section: string, data: any) => {
    setFormData((prev) => ({
      ...prev,
      [section]: { ...prev[section as keyof typeof prev], ...data },
    }));
  };

  const renderStepContent = () => {
    const step = steps[currentStep];

    switch (step.id) {
      case 'location':
        return (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Address or Location Name</label>
              <Input
                placeholder="Enter address or location"
                value={formData.location.address}
                onChange={(e) => updateFormData('location', { address: e.target.value })}
                className="mt-2"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Analysis Radius (meters)</label>
              <Input
                type="number"
                placeholder="1000"
                value={formData.location.radius}
                onChange={(e) => updateFormData('location', { radius: parseInt(e.target.value) })}
                className="mt-2"
              />
              <p className="mt-1 text-xs text-muted-foreground">
                Area around the location to analyze
              </p>
            </div>
            <div className="rounded-lg border bg-muted/50 p-4">
              <p className="text-sm text-muted-foreground">
                Click on the map to select a location, or enter an address above.
              </p>
            </div>
          </div>
        );

      case 'criteria':
        return (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Business Type</label>
              <Input
                placeholder="e.g., Coffee Shop, Restaurant, Retail Store"
                value={formData.criteria.businessType}
                onChange={(e) => updateFormData('criteria', { businessType: e.target.value })}
                className="mt-2"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Target Audience</label>
              <Input
                placeholder="e.g., Young professionals, Families, Students"
                value={formData.criteria.targetAudience}
                onChange={(e) => updateFormData('criteria', { targetAudience: e.target.value })}
                className="mt-2"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Price Range</label>
              <select
                className="mt-2 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={formData.criteria.priceRange}
                onChange={(e) => updateFormData('criteria', { priceRange: e.target.value })}
              >
                <option value="">Select price range</option>
                <option value="budget">Budget ($)</option>
                <option value="mid-range">Mid-range ($$)</option>
                <option value="premium">Premium ($$$)</option>
                <option value="luxury">Luxury ($$$$)</option>
              </select>
            </div>
          </div>
        );

      case 'parameters':
        return (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Select the types of analysis you want to perform:
            </p>
            {[
              { key: 'competitorAnalysis', label: 'Competitor Analysis', description: 'Identify and analyze competitors in the area' },
              { key: 'demographicAnalysis', label: 'Demographic Analysis', description: 'Analyze population demographics and characteristics' },
              { key: 'trafficAnalysis', label: 'Traffic Analysis', description: 'Analyze foot traffic and accessibility' },
              { key: 'seasonalAnalysis', label: 'Seasonal Analysis', description: 'Analyze seasonal trends and patterns' },
            ].map((param) => (
              <label
                key={param.key}
                className="flex cursor-pointer items-start gap-3 rounded-lg border p-4 hover:bg-accent"
              >
                <input
                  type="checkbox"
                  checked={formData.parameters[param.key as keyof typeof formData.parameters]}
                  onChange={(e) => updateFormData('parameters', { [param.key]: e.target.checked })}
                  className="mt-1"
                />
                <div className="flex-1">
                  <p className="font-medium">{param.label}</p>
                  <p className="text-sm text-muted-foreground">{param.description}</p>
                </div>
              </label>
            ))}
          </div>
        );

      case 'review':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="mb-2 font-semibold">Location</h3>
              <div className="rounded-lg border bg-muted/50 p-4 text-sm">
                <p><strong>Address:</strong> {formData.location.address || 'Not specified'}</p>
                <p><strong>Radius:</strong> {formData.location.radius}m</p>
              </div>
            </div>
            <div>
              <h3 className="mb-2 font-semibold">Criteria</h3>
              <div className="rounded-lg border bg-muted/50 p-4 text-sm">
                <p><strong>Business Type:</strong> {formData.criteria.businessType || 'Not specified'}</p>
                <p><strong>Target Audience:</strong> {formData.criteria.targetAudience || 'Not specified'}</p>
                <p><strong>Price Range:</strong> {formData.criteria.priceRange || 'Not specified'}</p>
              </div>
            </div>
            <div>
              <h3 className="mb-2 font-semibold">Analysis Types</h3>
              <div className="rounded-lg border bg-muted/50 p-4 text-sm">
                {Object.entries(formData.parameters)
                  .filter(([_, value]) => value)
                  .map(([key]) => (
                    <p key={key}>✓ {key.replace(/([A-Z])/g, ' $1').trim()}</p>
                  ))}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>New Market Analysis</CardTitle>
        <CardDescription>
          Follow the steps to create a comprehensive market analysis
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Progress Steps */}
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === currentStep;
            const isCompleted = index < currentStep;

            return (
              <React.Fragment key={step.id}>
                <div className="flex flex-col items-center gap-2">
                  <div
                    className={cn(
                      'flex h-12 w-12 items-center justify-center rounded-full border-2 transition-colors',
                      isActive && 'border-primary bg-primary text-primary-foreground',
                      isCompleted && 'border-green-600 bg-green-600 text-white',
                      !isActive && !isCompleted && 'border-muted bg-background text-muted-foreground'
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="text-center">
                    <p className={cn('text-xs font-medium', isActive && 'text-primary')}>
                      {step.title}
                    </p>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      'h-0.5 flex-1 transition-colors',
                      isCompleted ? 'bg-green-600' : 'bg-muted'
                    )}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Step Content */}
        <div className="min-h-[300px] py-6">
          <h3 className="mb-2 text-lg font-semibold">{steps[currentStep].title}</h3>
          <p className="mb-6 text-sm text-muted-foreground">
            {steps[currentStep].description}
          </p>
          {renderStepContent()}
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between border-t pt-6">
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <div className="flex gap-2">
            {currentStep > 0 && (
              <Button variant="outline" onClick={handleBack}>
                <ChevronLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
            )}
            <Button onClick={handleNext}>
              {currentStep === steps.length - 1 ? (
                'Start Analysis'
              ) : (
                <>
                  Next
                  <ChevronRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Made with Bob
