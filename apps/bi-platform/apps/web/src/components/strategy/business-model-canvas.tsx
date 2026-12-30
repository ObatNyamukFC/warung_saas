/**
 * Business Model Canvas Builder Component
 * Interactive 9-block business model canvas
 */

'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Users,
  Gift,
  Radio,
  Heart,
  DollarSign,
  Package,
  Activity,
  Users2,
  TrendingDown,
  Plus,
  Edit,
  Trash2,
  Save,
  Lightbulb,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export interface CanvasBlock {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  items: string[];
  color: string;
  suggestions: string[];
}

export interface BusinessModelCanvas {
  customerSegments: string[];
  valuePropositions: string[];
  channels: string[];
  customerRelationships: string[];
  revenueStreams: string[];
  keyResources: string[];
  keyActivities: string[];
  keyPartnerships: string[];
  costStructure: string[];
}

interface BusinessModelCanvasProps {
  canvas: BusinessModelCanvas;
  onUpdateCanvas: (canvas: BusinessModelCanvas) => void;
  onGenerateSuggestions?: () => void;
}

const canvasBlocks: CanvasBlock[] = [
  {
    id: 'keyPartnerships',
    title: 'Key Partnerships',
    description: 'Who are your key partners and suppliers?',
    icon: Users2,
    items: [],
    color: 'bg-blue-50 border-blue-200',
    suggestions: [
      'Suppliers',
      'Strategic alliances',
      'Joint ventures',
      'Coopetition',
    ],
  },
  {
    id: 'keyActivities',
    title: 'Key Activities',
    description: 'What key activities does your value proposition require?',
    icon: Activity,
    items: [],
    color: 'bg-purple-50 border-purple-200',
    suggestions: [
      'Production',
      'Problem solving',
      'Platform/network',
      'Marketing',
    ],
  },
  {
    id: 'keyResources',
    title: 'Key Resources',
    description: 'What key resources does your value proposition require?',
    icon: Package,
    items: [],
    color: 'bg-indigo-50 border-indigo-200',
    suggestions: [
      'Physical assets',
      'Intellectual property',
      'Human resources',
      'Financial resources',
    ],
  },
  {
    id: 'valuePropositions',
    title: 'Value Propositions',
    description: 'What value do you deliver to the customer?',
    icon: Gift,
    items: [],
    color: 'bg-green-50 border-green-200',
    suggestions: [
      'Newness',
      'Performance',
      'Customization',
      'Design',
      'Price',
      'Convenience',
    ],
  },
  {
    id: 'customerRelationships',
    title: 'Customer Relationships',
    description: 'What type of relationship does each customer segment expect?',
    icon: Heart,
    items: [],
    color: 'bg-pink-50 border-pink-200',
    suggestions: [
      'Personal assistance',
      'Self-service',
      'Automated services',
      'Communities',
    ],
  },
  {
    id: 'channels',
    title: 'Channels',
    description: 'Through which channels do customers want to be reached?',
    icon: Radio,
    items: [],
    color: 'bg-yellow-50 border-yellow-200',
    suggestions: [
      'Direct sales',
      'Online store',
      'Physical store',
      'Partner channels',
    ],
  },
  {
    id: 'customerSegments',
    title: 'Customer Segments',
    description: 'For whom are you creating value?',
    icon: Users,
    items: [],
    color: 'bg-orange-50 border-orange-200',
    suggestions: [
      'Mass market',
      'Niche market',
      'Segmented',
      'Diversified',
      'Multi-sided',
    ],
  },
  {
    id: 'costStructure',
    title: 'Cost Structure',
    description: 'What are the most important costs in your business model?',
    icon: TrendingDown,
    items: [],
    color: 'bg-red-50 border-red-200',
    suggestions: [
      'Fixed costs',
      'Variable costs',
      'Economies of scale',
      'Economies of scope',
    ],
  },
  {
    id: 'revenueStreams',
    title: 'Revenue Streams',
    description: 'For what value are customers willing to pay?',
    icon: DollarSign,
    items: [],
    color: 'bg-emerald-50 border-emerald-200',
    suggestions: [
      'Asset sale',
      'Usage fee',
      'Subscription',
      'Licensing',
      'Advertising',
    ],
  },
];

export function BusinessModelCanvas({
  canvas,
  onUpdateCanvas,
  onGenerateSuggestions,
}: BusinessModelCanvasProps) {
  const [editingBlock, setEditingBlock] = React.useState<string | null>(null);
  const [newItem, setNewItem] = React.useState('');

  const handleAddItem = (blockId: keyof BusinessModelCanvas) => {
    if (!newItem.trim()) return;

    const updatedCanvas = {
      ...canvas,
      [blockId]: [...canvas[blockId], newItem.trim()],
    };
    onUpdateCanvas(updatedCanvas);
    setNewItem('');
    setEditingBlock(null);
  };

  const handleRemoveItem = (blockId: keyof BusinessModelCanvas, index: number) => {
    const updatedCanvas = {
      ...canvas,
      [blockId]: canvas[blockId].filter((_, i) => i !== index),
    };
    onUpdateCanvas(updatedCanvas);
  };

  const handleAddSuggestion = (blockId: keyof BusinessModelCanvas, suggestion: string) => {
    if (canvas[blockId].includes(suggestion)) return;

    const updatedCanvas = {
      ...canvas,
      [blockId]: [...canvas[blockId], suggestion],
    };
    onUpdateCanvas(updatedCanvas);
  };

  const getBlockData = (block: CanvasBlock) => {
    return canvas[block.id as keyof BusinessModelCanvas] || [];
  };

  const renderBlock = (block: CanvasBlock) => {
    const Icon = block.icon;
    const items = getBlockData(block);
    const isEditing = editingBlock === block.id;

    return (
      <Card key={block.id} className={cn('h-full', block.color)}>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <Icon className="h-5 w-5" />
              <CardTitle className="text-sm">{block.title}</CardTitle>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6"
              onClick={() => setEditingBlock(isEditing ? null : block.id)}
            >
              {isEditing ? <Save className="h-3 w-3" /> : <Edit className="h-3 w-3" />}
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">{block.description}</p>
        </CardHeader>

        <CardContent className="space-y-3">
          {/* Existing Items */}
          {items.length > 0 && (
            <div className="space-y-2">
              {items.map((item, index) => (
                <div
                  key={index}
                  className="group flex items-start justify-between gap-2 rounded-md bg-background p-2 text-sm"
                >
                  <span className="flex-1">{item}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-5 w-5 opacity-0 group-hover:opacity-100"
                    onClick={() => handleRemoveItem(block.id as keyof BusinessModelCanvas, index)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </div>
          )}

          {/* Add New Item */}
          {isEditing && (
            <div className="space-y-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add new item..."
                  value={newItem}
                  onChange={(e) => setNewItem(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleAddItem(block.id as keyof BusinessModelCanvas);
                    }
                  }}
                  className="flex-1 rounded-md border bg-background px-3 py-1 text-sm"
                />
                <Button
                  size="sm"
                  onClick={() => handleAddItem(block.id as keyof BusinessModelCanvas)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              {/* Suggestions */}
              {block.suggestions.length > 0 && (
                <div>
                  <p className="mb-1 text-xs text-muted-foreground">Suggestions:</p>
                  <div className="flex flex-wrap gap-1">
                    {block.suggestions.map((suggestion, index) => (
                      <Badge
                        key={index}
                        variant="outline"
                        className="cursor-pointer text-xs hover:bg-primary hover:text-primary-foreground"
                        onClick={() =>
                          handleAddSuggestion(block.id as keyof BusinessModelCanvas, suggestion)
                        }
                      >
                        <Plus className="mr-1 h-3 w-3" />
                        {suggestion}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Empty State */}
          {items.length === 0 && !isEditing && (
            <div className="flex flex-col items-center justify-center py-4 text-center">
              <p className="text-xs text-muted-foreground">No items yet</p>
              <Button
                variant="ghost"
                size="sm"
                className="mt-2"
                onClick={() => setEditingBlock(block.id)}
              >
                <Plus className="mr-1 h-3 w-3" />
                Add Item
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Business Model Canvas</h2>
          <p className="mt-2 text-muted-foreground">
            Define your business model using the 9 building blocks framework
          </p>
        </div>
        <Button onClick={onGenerateSuggestions}>
          <Lightbulb className="mr-2 h-4 w-4" />
          AI Suggestions
        </Button>
      </div>

      {/* Canvas Grid */}
      <div className="grid gap-4">
        {/* Row 1: Key Partners, Key Activities, Value Propositions, Customer Relationships, Customer Segments */}
        <div className="grid gap-4 lg:grid-cols-5">
          <div className="lg:row-span-2">{renderBlock(canvasBlocks[0])}</div>
          <div>{renderBlock(canvasBlocks[1])}</div>
          <div className="lg:row-span-2">{renderBlock(canvasBlocks[3])}</div>
          <div>{renderBlock(canvasBlocks[4])}</div>
          <div className="lg:row-span-2">{renderBlock(canvasBlocks[6])}</div>
        </div>

        {/* Row 2: Key Resources, Channels */}
        <div className="grid gap-4 lg:grid-cols-5">
          <div className="lg:col-start-2">{renderBlock(canvasBlocks[2])}</div>
          <div className="lg:col-start-4">{renderBlock(canvasBlocks[5])}</div>
        </div>

        {/* Row 3: Cost Structure, Revenue Streams */}
        <div className="grid gap-4 lg:grid-cols-2">
          {renderBlock(canvasBlocks[7])}
          {renderBlock(canvasBlocks[8])}
        </div>
      </div>

      {/* Progress Indicator */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Canvas Completion</p>
              <p className="text-sm text-muted-foreground">
                {Object.values(canvas).filter((items) => items.length > 0).length} of 9 blocks completed
              </p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">
                {Math.round(
                  (Object.values(canvas).filter((items) => items.length > 0).length / 9) * 100
                )}
                %
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Made with Bob
