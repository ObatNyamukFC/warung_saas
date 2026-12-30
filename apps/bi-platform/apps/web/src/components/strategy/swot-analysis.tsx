/**
 * SWOT Analysis Generator Component
 * AI-powered SWOT analysis with visual matrix
 */

'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  TrendingUp,
  AlertTriangle,
  Target,
  Shield,
  Plus,
  Trash2,
  Sparkles,
  Download,
  Edit,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export interface SWOTAnalysis {
  strengths: SWOTItem[];
  weaknesses: SWOTItem[];
  opportunities: SWOTItem[];
  threats: SWOTItem[];
}

export interface SWOTItem {
  id: string;
  text: string;
  impact: 'high' | 'medium' | 'low';
  category?: string;
}

interface SWOTAnalysisProps {
  swot: SWOTAnalysis;
  onUpdateSWOT: (swot: SWOTAnalysis) => void;
  onGenerateAI?: () => void;
  isGenerating?: boolean;
}

const swotSections = [
  {
    key: 'strengths' as keyof SWOTAnalysis,
    title: 'Strengths',
    description: 'Internal positive attributes',
    icon: TrendingUp,
    color: 'bg-green-50 border-green-200 text-green-900',
    badgeColor: 'bg-green-100 text-green-800',
  },
  {
    key: 'weaknesses' as keyof SWOTAnalysis,
    title: 'Weaknesses',
    description: 'Internal negative attributes',
    icon: AlertTriangle,
    color: 'bg-red-50 border-red-200 text-red-900',
    badgeColor: 'bg-red-100 text-red-800',
  },
  {
    key: 'opportunities' as keyof SWOTAnalysis,
    title: 'Opportunities',
    description: 'External positive factors',
    icon: Target,
    color: 'bg-blue-50 border-blue-200 text-blue-900',
    badgeColor: 'bg-blue-100 text-blue-800',
  },
  {
    key: 'threats' as keyof SWOTAnalysis,
    title: 'Threats',
    description: 'External negative factors',
    icon: Shield,
    color: 'bg-orange-50 border-orange-200 text-orange-900',
    badgeColor: 'bg-orange-100 text-orange-800',
  },
];

const impactColors = {
  high: 'bg-red-100 text-red-800',
  medium: 'bg-yellow-100 text-yellow-800',
  low: 'bg-green-100 text-green-800',
};

export function SWOTAnalysisComponent({
  swot,
  onUpdateSWOT,
  onGenerateAI,
  isGenerating = false,
}: SWOTAnalysisProps) {
  const [editingSection, setEditingSection] = React.useState<keyof SWOTAnalysis | null>(null);
  const [newItem, setNewItem] = React.useState('');
  const [newItemImpact, setNewItemImpact] = React.useState<'high' | 'medium' | 'low'>('medium');

  const handleAddItem = (section: keyof SWOTAnalysis) => {
    if (!newItem.trim()) return;

    const item: SWOTItem = {
      id: Date.now().toString(),
      text: newItem.trim(),
      impact: newItemImpact,
    };

    const updatedSWOT = {
      ...swot,
      [section]: [...swot[section], item],
    };
    onUpdateSWOT(updatedSWOT);
    setNewItem('');
    setNewItemImpact('medium');
    setEditingSection(null);
  };

  const handleRemoveItem = (section: keyof SWOTAnalysis, itemId: string) => {
    const updatedSWOT = {
      ...swot,
      [section]: swot[section].filter((item) => item.id !== itemId),
    };
    onUpdateSWOT(updatedSWOT);
  };

  const getTotalItems = () => {
    return Object.values(swot).reduce((total, items) => total + items.length, 0);
  };

  const getHighImpactCount = () => {
    return Object.values(swot).reduce(
      (total, items) => total + items.filter((item: SWOTItem) => item.impact === 'high').length,
      0
    );
  };

  const renderSection = (section: typeof swotSections[0]) => {
    const Icon = section.icon;
    const items = swot[section.key];
    const isEditing = editingSection === section.key;

    return (
      <Card key={section.key} className={cn('h-full', section.color)}>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <Icon className="h-5 w-5" />
              <div>
                <CardTitle className="text-base">{section.title}</CardTitle>
                <p className="text-xs text-muted-foreground">{section.description}</p>
              </div>
            </div>
            <Badge className={section.badgeColor}>{items.length}</Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-3">
          {/* Existing Items */}
          {items.length > 0 && (
            <div className="space-y-2">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="group flex items-start justify-between gap-2 rounded-md bg-background p-3"
                >
                  <div className="flex-1 space-y-1">
                    <p className="text-sm">{item.text}</p>
                    <Badge variant="outline" className={cn('text-xs', impactColors[item.impact])}>
                      {item.impact.toUpperCase()} Impact
                    </Badge>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 opacity-0 group-hover:opacity-100"
                    onClick={() => handleRemoveItem(section.key, item.id)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </div>
          )}

          {/* Add New Item */}
          {isEditing ? (
            <div className="space-y-2">
              <textarea
                placeholder={`Add ${section.title.toLowerCase()}...`}
                value={newItem}
                onChange={(e) => setNewItem(e.target.value)}
                className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                rows={3}
              />
              <div className="flex items-center gap-2">
                <select
                  value={newItemImpact}
                  onChange={(e) => setNewItemImpact(e.target.value as any)}
                  className="rounded-md border bg-background px-3 py-1 text-sm"
                >
                  <option value="low">Low Impact</option>
                  <option value="medium">Medium Impact</option>
                  <option value="high">High Impact</option>
                </select>
                <Button size="sm" onClick={() => handleAddItem(section.key)}>
                  <Plus className="mr-1 h-4 w-4" />
                  Add
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setEditingSection(null)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              onClick={() => setEditingSection(section.key)}
            >
              <Plus className="mr-1 h-4 w-4" />
              Add {section.title}
            </Button>
          )}
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">SWOT Analysis</h2>
          <p className="mt-2 text-muted-foreground">
            Analyze your business strengths, weaknesses, opportunities, and threats
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => window.print()}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button onClick={onGenerateAI} disabled={isGenerating}>
            <Sparkles className={cn('mr-2 h-4 w-4', isGenerating && 'animate-spin')} />
            {isGenerating ? 'Generating...' : 'AI Generate'}
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold">{getTotalItems()}</p>
              <p className="text-sm text-muted-foreground">Total Items</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold">{getHighImpactCount()}</p>
              <p className="text-sm text-muted-foreground">High Impact</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold">
                {getTotalItems() > 0 ? Math.round((getTotalItems() / 20) * 100) : 0}%
              </p>
              <p className="text-sm text-muted-foreground">Completion</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* SWOT Matrix */}
      <div className="grid gap-4 lg:grid-cols-2">
        {swotSections.map((section) => renderSection(section))}
      </div>

      {/* Strategic Recommendations */}
      {getTotalItems() >= 8 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5" />
              Strategic Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-lg border bg-muted/50 p-4">
              <p className="mb-2 font-medium">SO Strategy (Strengths-Opportunities)</p>
              <p className="text-sm text-muted-foreground">
                Leverage your strengths to capitalize on opportunities in the market
              </p>
            </div>
            <div className="rounded-lg border bg-muted/50 p-4">
              <p className="mb-2 font-medium">WO Strategy (Weaknesses-Opportunities)</p>
              <p className="text-sm text-muted-foreground">
                Overcome weaknesses by taking advantage of opportunities
              </p>
            </div>
            <div className="rounded-lg border bg-muted/50 p-4">
              <p className="mb-2 font-medium">ST Strategy (Strengths-Threats)</p>
              <p className="text-sm text-muted-foreground">
                Use strengths to avoid or minimize threats
              </p>
            </div>
            <div className="rounded-lg border bg-muted/50 p-4">
              <p className="mb-2 font-medium">WT Strategy (Weaknesses-Threats)</p>
              <p className="text-sm text-muted-foreground">
                Minimize weaknesses and avoid threats through defensive strategies
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

// Made with Bob
