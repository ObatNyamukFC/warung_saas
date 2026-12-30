/**
 * Report Builder Component
 * Drag-and-drop report builder with customizable sections
 */

'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Plus,
  Trash2,
  GripVertical,
  Eye,
  Download,
  Share2,
  FileText,
  BarChart3,
  PieChart,
  TrendingUp,
  MapPin,
  Users,
  DollarSign,
  Calendar,
  Target,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export type ReportSectionType =
  | 'executive-summary'
  | 'market-analysis'
  | 'competitor-analysis'
  | 'swot-analysis'
  | 'financial-projections'
  | 'revenue-forecast'
  | 'cost-breakdown'
  | 'timeline'
  | 'recommendations'
  | 'appendix';

export interface ReportSection {
  id: string;
  type: ReportSectionType;
  title: string;
  content: string;
  order: number;
  isVisible: boolean;
}

export interface Report {
  id: string;
  title: string;
  description: string;
  sections: ReportSection[];
  createdAt: Date;
  updatedAt: Date;
}

interface ReportBuilderProps {
  report: Report;
  onUpdateReport: (report: Report) => void;
  onPreview: () => void;
  onExport: (format: 'pdf' | 'docx' | 'html') => void;
}

const sectionTemplates: {
  type: ReportSectionType;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  defaultContent: string;
}[] = [
  {
    type: 'executive-summary',
    title: 'Executive Summary',
    icon: FileText,
    description: 'High-level overview of the business plan',
    defaultContent: 'Provide a concise overview of your business opportunity, target market, and key success factors.',
  },
  {
    type: 'market-analysis',
    title: 'Market Analysis',
    icon: BarChart3,
    description: 'Market size, trends, and opportunities',
    defaultContent: 'Analyze market size, growth trends, customer demographics, and market opportunities.',
  },
  {
    type: 'competitor-analysis',
    title: 'Competitor Analysis',
    icon: Users,
    description: 'Competitive landscape and positioning',
    defaultContent: 'Identify key competitors, their strengths/weaknesses, and your competitive advantages.',
  },
  {
    type: 'swot-analysis',
    title: 'SWOT Analysis',
    icon: Target,
    description: 'Strengths, weaknesses, opportunities, threats',
    defaultContent: 'Comprehensive SWOT analysis of your business.',
  },
  {
    type: 'financial-projections',
    title: 'Financial Projections',
    icon: DollarSign,
    description: 'Revenue, costs, and profitability forecasts',
    defaultContent: 'Detailed financial projections including revenue, expenses, and profit margins.',
  },
  {
    type: 'revenue-forecast',
    title: 'Revenue Forecast',
    icon: TrendingUp,
    description: '12-month revenue projections',
    defaultContent: 'Month-by-month revenue forecasts with growth assumptions.',
  },
  {
    type: 'cost-breakdown',
    title: 'Cost Breakdown',
    icon: PieChart,
    description: 'Startup and operating costs',
    defaultContent: 'Detailed breakdown of startup costs and monthly operating expenses.',
  },
  {
    type: 'timeline',
    title: 'Implementation Timeline',
    icon: Calendar,
    description: 'Launch timeline and milestones',
    defaultContent: 'Week-by-week implementation plan with key milestones.',
  },
  {
    type: 'recommendations',
    title: 'Recommendations',
    icon: Target,
    description: 'Strategic recommendations and next steps',
    defaultContent: 'Key recommendations and action items for business success.',
  },
  {
    type: 'appendix',
    title: 'Appendix',
    icon: FileText,
    description: 'Supporting documents and data',
    defaultContent: 'Additional supporting information, charts, and references.',
  },
];

export function ReportBuilder({
  report,
  onUpdateReport,
  onPreview,
  onExport,
}: ReportBuilderProps) {
  const [draggedSection, setDraggedSection] = React.useState<string | null>(null);
  const [editingSection, setEditingSection] = React.useState<string | null>(null);

  const handleAddSection = (type: ReportSectionType) => {
    const template = sectionTemplates.find((t) => t.type === type);
    if (!template) return;

    const newSection: ReportSection = {
      id: Date.now().toString(),
      type,
      title: template.title,
      content: template.defaultContent,
      order: report.sections.length,
      isVisible: true,
    };

    onUpdateReport({
      ...report,
      sections: [...report.sections, newSection],
      updatedAt: new Date(),
    });
  };

  const handleUpdateSection = (id: string, updates: Partial<ReportSection>) => {
    const updatedSections = report.sections.map((section) =>
      section.id === id ? { ...section, ...updates } : section
    );

    onUpdateReport({
      ...report,
      sections: updatedSections,
      updatedAt: new Date(),
    });
  };

  const handleRemoveSection = (id: string) => {
    const updatedSections = report.sections
      .filter((section) => section.id !== id)
      .map((section, index) => ({ ...section, order: index }));

    onUpdateReport({
      ...report,
      sections: updatedSections,
      updatedAt: new Date(),
    });
  };

  const handleDragStart = (id: string) => {
    setDraggedSection(id);
  };

  const handleDragOver = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    if (!draggedSection || draggedSection === targetId) return;

    const draggedIndex = report.sections.findIndex((s) => s.id === draggedSection);
    const targetIndex = report.sections.findIndex((s) => s.id === targetId);

    const newSections = [...report.sections];
    const [removed] = newSections.splice(draggedIndex, 1);
    newSections.splice(targetIndex, 0, removed);

    const reorderedSections = newSections.map((section, index) => ({
      ...section,
      order: index,
    }));

    onUpdateReport({
      ...report,
      sections: reorderedSections,
      updatedAt: new Date(),
    });
  };

  const handleDragEnd = () => {
    setDraggedSection(null);
  };

  const availableSections = sectionTemplates.filter(
    (template) => !report.sections.some((section) => section.type === template.type)
  );

  const sortedSections = [...report.sections].sort((a, b) => a.order - b.order);

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Section Library */}
      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Available Sections</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {availableSections.length === 0 ? (
              <p className="text-sm text-muted-foreground">All sections added</p>
            ) : (
              availableSections.map((template) => {
                const Icon = template.icon;
                return (
                  <Button
                    key={template.type}
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => handleAddSection(template.type)}
                  >
                    <Icon className="mr-2 h-4 w-4" />
                    <div className="flex-1 text-left">
                      <p className="text-sm font-medium">{template.title}</p>
                      <p className="text-xs text-muted-foreground">{template.description}</p>
                    </div>
                    <Plus className="h-4 w-4" />
                  </Button>
                );
              })
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="outline" className="w-full" onClick={onPreview}>
              <Eye className="mr-2 h-4 w-4" />
              Preview Report
            </Button>
            <Button variant="outline" className="w-full" onClick={() => onExport('pdf')}>
              <Download className="mr-2 h-4 w-4" />
              Export as PDF
            </Button>
            <Button variant="outline" className="w-full" onClick={() => onExport('docx')}>
              <Download className="mr-2 h-4 w-4" />
              Export as DOCX
            </Button>
            <Button variant="outline" className="w-full">
              <Share2 className="mr-2 h-4 w-4" />
              Share Report
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Report Builder */}
      <div className="lg:col-span-2 space-y-4">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <input
                  type="text"
                  value={report.title}
                  onChange={(e) =>
                    onUpdateReport({ ...report, title: e.target.value, updatedAt: new Date() })
                  }
                  className="text-xl font-bold border-none bg-transparent focus:outline-none focus:ring-2 focus:ring-primary rounded px-2"
                  placeholder="Report Title"
                />
                <input
                  type="text"
                  value={report.description}
                  onChange={(e) =>
                    onUpdateReport({
                      ...report,
                      description: e.target.value,
                      updatedAt: new Date(),
                    })
                  }
                  className="mt-1 text-sm text-muted-foreground border-none bg-transparent focus:outline-none focus:ring-2 focus:ring-primary rounded px-2"
                  placeholder="Report description"
                />
              </div>
              <Badge variant="outline">
                {report.sections.length} sections
              </Badge>
            </div>
          </CardHeader>
        </Card>

        {sortedSections.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <FileText className="mb-4 h-12 w-12 text-muted-foreground" />
              <p className="mb-2 text-lg font-medium">No sections yet</p>
              <p className="text-sm text-muted-foreground">
                Add sections from the library to build your report
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {sortedSections.map((section) => {
              const template = sectionTemplates.find((t) => t.type === section.type);
              const Icon = template?.icon || FileText;
              const isEditing = editingSection === section.id;

              return (
                <Card
                  key={section.id}
                  draggable
                  onDragStart={() => handleDragStart(section.id)}
                  onDragOver={(e) => handleDragOver(e, section.id)}
                  onDragEnd={handleDragEnd}
                  className={cn(
                    'cursor-move transition-all',
                    draggedSection === section.id && 'opacity-50'
                  )}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-3">
                      <GripVertical className="h-5 w-5 text-muted-foreground" />
                      <Icon className="h-5 w-5" />
                      <div className="flex-1">
                        {isEditing ? (
                          <input
                            type="text"
                            value={section.title}
                            onChange={(e) =>
                              handleUpdateSection(section.id, { title: e.target.value })
                            }
                            className="w-full rounded-md border bg-background px-2 py-1 text-sm font-medium"
                          />
                        ) : (
                          <CardTitle className="text-base">{section.title}</CardTitle>
                        )}
                      </div>
                      <div className="flex gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => setEditingSection(isEditing ? null : section.id)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => handleRemoveSection(section.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>

                  {isEditing && (
                    <CardContent>
                      <textarea
                        value={section.content}
                        onChange={(e) =>
                          handleUpdateSection(section.id, { content: e.target.value })
                        }
                        className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                        rows={6}
                        placeholder="Section content..."
                      />
                    </CardContent>
                  )}
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// Made with Bob
