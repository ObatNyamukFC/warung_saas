/**
 * Strategy Generator Page
 * AI-powered business strategy builder with templates, canvas, SWOT, financials, and timeline
 */

'use client';

import * as React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  ArrowLeft,
  ArrowRight,
  Save,
  Download,
  Share2,
  CheckCircle,
} from 'lucide-react';
import {
  TemplateSelector,
  type StrategyTemplate,
} from '@/components/strategy/template-selector';
import {
  BusinessModelCanvas,
  type BusinessModelCanvas as CanvasType,
} from '@/components/strategy/business-model-canvas';
import {
  SWOTAnalysisComponent,
  type SWOTAnalysis,
  type SWOTItem,
} from '@/components/strategy/swot-analysis';
import {
  FinancialCalculator,
  type FinancialProjections,
  type CostItem,
  type Assumptions,
} from '@/components/strategy/financial-calculator';
import {
  ImplementationTimeline,
  type Timeline,
  type TimelineTask,
} from '@/components/strategy/implementation-timeline';

type Step = 'template' | 'canvas' | 'swot' | 'financial' | 'timeline' | 'review';

const steps: { key: Step; label: string; description: string }[] = [
  { key: 'template', label: 'Template', description: 'Choose business template' },
  { key: 'canvas', label: 'Business Model', description: 'Define your business model' },
  { key: 'swot', label: 'SWOT Analysis', description: 'Analyze strengths & weaknesses' },
  { key: 'financial', label: 'Financials', description: 'Project costs & revenue' },
  { key: 'timeline', label: 'Timeline', description: 'Plan implementation' },
  { key: 'review', label: 'Review', description: 'Review & export strategy' },
];

export default function StrategyPage() {
  const [currentStep, setCurrentStep] = React.useState<Step>('template');
  const [selectedTemplate, setSelectedTemplate] = React.useState<StrategyTemplate | null>(null);
  
  const [canvas, setCanvas] = React.useState<CanvasType>({
    customerSegments: [],
    valuePropositions: [],
    channels: [],
    customerRelationships: [],
    revenueStreams: [],
    keyResources: [],
    keyActivities: [],
    keyPartnerships: [],
    costStructure: [],
  });

  const [swot, setSwot] = React.useState<SWOTAnalysis>({
    strengths: [],
    weaknesses: [],
    opportunities: [],
    threats: [],
  });

  const [financials, setFinancials] = React.useState<FinancialProjections>({
    startupCosts: [],
    monthlyExpenses: [],
    assumptions: {
      averageTransactionValue: 100000,
      monthlyCustomers: 100,
      growthRate: 10,
      profitMargin: 30,
    },
  });

  const [timeline, setTimeline] = React.useState<Timeline>({
    tasks: [],
    totalWeeks: 16,
  });

  const getCurrentStepIndex = () => {
    return steps.findIndex((step) => step.key === currentStep);
  };

  const canProceed = () => {
    switch (currentStep) {
      case 'template':
        return selectedTemplate !== null;
      case 'canvas':
        return Object.values(canvas).some((items) => items.length > 0);
      case 'swot':
        return Object.values(swot).some((items) => items.length > 0);
      case 'financial':
        return financials.startupCosts.length > 0 || financials.monthlyExpenses.length > 0;
      case 'timeline':
        return timeline.tasks.length > 0;
      default:
        return true;
    }
  };

  const handleNext = () => {
    const currentIndex = getCurrentStepIndex();
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1].key);
    }
  };

  const handlePrevious = () => {
    const currentIndex = getCurrentStepIndex();
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1].key);
    }
  };

  const handleTemplateSelect = (template: StrategyTemplate) => {
    setSelectedTemplate(template);
  };

  const handleGenerateAISWOT = () => {
    // Mock AI generation
    const mockStrengths: SWOTItem[] = [
      { id: '1', text: 'Strong local market knowledge', impact: 'high' },
      { id: '2', text: 'Low competition in target area', impact: 'high' },
      { id: '3', text: 'Experienced team', impact: 'medium' },
    ];

    const mockWeaknesses: SWOTItem[] = [
      { id: '4', text: 'Limited initial capital', impact: 'medium' },
      { id: '5', text: 'No established brand', impact: 'low' },
    ];

    const mockOpportunities: SWOTItem[] = [
      { id: '6', text: 'Growing market demand', impact: 'high' },
      { id: '7', text: 'Government support programs', impact: 'medium' },
    ];

    const mockThreats: SWOTItem[] = [
      { id: '8', text: 'Economic uncertainty', impact: 'medium' },
      { id: '9', text: 'Potential new competitors', impact: 'low' },
    ];

    setSwot({
      strengths: mockStrengths,
      weaknesses: mockWeaknesses,
      opportunities: mockOpportunities,
      threats: mockThreats,
    });
  };

  const handleSaveStrategy = () => {
    console.log('Saving strategy...', {
      template: selectedTemplate,
      canvas,
      swot,
      financials,
      timeline,
    });
    // In production: save to database
  };

  const handleExportStrategy = () => {
    console.log('Exporting strategy...');
    // In production: generate PDF/DOCX
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 'template':
        return (
          <TemplateSelector
            onSelectTemplate={handleTemplateSelect}
            selectedTemplate={selectedTemplate || undefined}
          />
        );
      case 'canvas':
        return (
          <BusinessModelCanvas
            canvas={canvas}
            onUpdateCanvas={setCanvas}
            onGenerateSuggestions={() => console.log('Generate suggestions')}
          />
        );
      case 'swot':
        return (
          <SWOTAnalysisComponent
            swot={swot}
            onUpdateSWOT={setSwot}
            onGenerateAI={handleGenerateAISWOT}
          />
        );
      case 'financial':
        return (
          <FinancialCalculator
            projections={financials}
            onUpdateProjections={setFinancials}
          />
        );
      case 'timeline':
        return (
          <ImplementationTimeline
            timeline={timeline}
            onUpdateTimeline={setTimeline}
          />
        );
      case 'review':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold">Strategy Review</h2>
              <p className="mt-2 text-muted-foreground">
                Review your complete business strategy before exporting
              </p>
            </div>

            <div className="grid gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Selected Template</p>
                      <p className="text-sm text-muted-foreground">
                        {selectedTemplate?.name || 'None'}
                      </p>
                    </div>
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Business Model Canvas</p>
                      <p className="text-sm text-muted-foreground">
                        {Object.values(canvas).filter((items) => items.length > 0).length} of 9 blocks completed
                      </p>
                    </div>
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">SWOT Analysis</p>
                      <p className="text-sm text-muted-foreground">
                        {Object.values(swot).reduce((total, items) => total + items.length, 0)} items analyzed
                      </p>
                    </div>
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Financial Projections</p>
                      <p className="text-sm text-muted-foreground">
                        {financials.startupCosts.length + financials.monthlyExpenses.length} cost items defined
                      </p>
                    </div>
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Implementation Timeline</p>
                      <p className="text-sm text-muted-foreground">
                        {timeline.tasks.length} tasks planned over {timeline.totalWeeks} weeks
                      </p>
                    </div>
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex gap-4">
              <Button className="flex-1" size="lg" onClick={handleExportStrategy}>
                <Download className="mr-2 h-5 w-5" />
                Export as PDF
              </Button>
              <Button className="flex-1" size="lg" variant="outline" onClick={handleSaveStrategy}>
                <Save className="mr-2 h-5 w-5" />
                Save Strategy
              </Button>
              <Button className="flex-1" size="lg" variant="outline">
                <Share2 className="mr-2 h-5 w-5" />
                Share
              </Button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Strategy Generator</h1>
        <p className="mt-2 text-muted-foreground">
          Create a comprehensive business strategy with AI-powered insights
        </p>
      </div>

      {/* Progress Steps */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const isActive = step.key === currentStep;
              const isCompleted = getCurrentStepIndex() > index;

              return (
                <React.Fragment key={step.key}>
                  <div className="flex flex-col items-center">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${
                        isActive
                          ? 'border-primary bg-primary text-primary-foreground'
                          : isCompleted
                          ? 'border-green-600 bg-green-600 text-white'
                          : 'border-muted bg-background'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle className="h-5 w-5" />
                      ) : (
                        <span className="text-sm font-medium">{index + 1}</span>
                      )}
                    </div>
                    <div className="mt-2 text-center">
                      <p className={`text-sm font-medium ${isActive ? 'text-primary' : ''}`}>
                        {step.label}
                      </p>
                      <p className="text-xs text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="flex-1 border-t-2 border-muted mx-4" />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Step Content */}
      <div>{renderStepContent()}</div>

      {/* Navigation */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={getCurrentStepIndex() === 0}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Previous
            </Button>

            <div className="flex items-center gap-2">
              <Badge variant="outline">
                Step {getCurrentStepIndex() + 1} of {steps.length}
              </Badge>
              {!canProceed() && currentStep !== 'review' && (
                <Badge variant="destructive">Complete this step to continue</Badge>
              )}
            </div>

            <Button
              onClick={handleNext}
              disabled={!canProceed() || getCurrentStepIndex() === steps.length - 1}
            >
              Next
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Made with Bob
