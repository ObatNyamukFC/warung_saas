/**
 * Reports Page
 * Create, manage, and export business reports
 */

'use client';

import * as React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  ArrowLeft,
  FileText,
  Download,
  Share2,
  Save,
} from 'lucide-react';
import {
  ReportBuilder,
  type Report,
  type ReportSection,
} from '@/components/reports/report-builder';
import { ReportList } from '@/components/reports/report-list';
import { ReportPreview } from '@/components/reports/report-preview';

type ViewMode = 'list' | 'builder' | 'preview';

export default function ReportsPage() {
  const [viewMode, setViewMode] = React.useState<ViewMode>('list');
  const [reports, setReports] = React.useState<Report[]>([
    {
      id: '1',
      title: 'Q1 2024 Business Plan',
      description: 'Comprehensive business plan for water purification service',
      sections: [
        {
          id: '1',
          type: 'executive-summary',
          title: 'Executive Summary',
          content: 'This business plan outlines the strategy for launching a water purification and delivery service in underserved communities.',
          order: 0,
          isVisible: true,
        },
        {
          id: '2',
          type: 'market-analysis',
          title: 'Market Analysis',
          content: 'The target market consists of 2,500 households in Kampung Baru area with limited access to clean water.',
          order: 1,
          isVisible: true,
        },
      ],
      createdAt: new Date(Date.now() - 86400000 * 7),
      updatedAt: new Date(Date.now() - 86400000 * 2),
    },
    {
      id: '2',
      title: 'Mobile Market Feasibility Study',
      description: 'Market research and financial projections for mobile produce market',
      sections: [
        {
          id: '3',
          type: 'executive-summary',
          title: 'Executive Summary',
          content: 'Feasibility study for launching a mobile vegetable market serving industrial workers.',
          order: 0,
          isVisible: true,
        },
      ],
      createdAt: new Date(Date.now() - 86400000 * 14),
      updatedAt: new Date(Date.now() - 86400000 * 5),
    },
  ]);

  const [currentReport, setCurrentReport] = React.useState<Report | null>(null);

  const handleCreateNew = () => {
    const newReport: Report = {
      id: Date.now().toString(),
      title: 'Untitled Report',
      description: '',
      sections: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setCurrentReport(newReport);
    setViewMode('builder');
  };

  const handleSelectReport = (report: Report) => {
    setCurrentReport(report);
    setViewMode('builder');
  };

  const handleUpdateReport = (updatedReport: Report) => {
    setCurrentReport(updatedReport);
    
    // Update in list
    setReports((prev) => {
      const exists = prev.find((r) => r.id === updatedReport.id);
      if (exists) {
        return prev.map((r) => (r.id === updatedReport.id ? updatedReport : r));
      }
      return [...prev, updatedReport];
    });
  };

  const handleDeleteReport = (id: string) => {
    setReports((prev) => prev.filter((r) => r.id !== id));
    if (currentReport?.id === id) {
      setCurrentReport(null);
      setViewMode('list');
    }
  };

  const handleDuplicateReport = (id: string) => {
    const report = reports.find((r) => r.id === id);
    if (!report) return;

    const duplicated: Report = {
      ...report,
      id: Date.now().toString(),
      title: `${report.title} (Copy)`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setReports((prev) => [...prev, duplicated]);
  };

  const handleExport = (id: string, format: 'pdf' | 'docx') => {
    console.log(`Exporting report ${id} as ${format}`);
    // In production: generate and download file
  };

  const handlePreview = () => {
    if (currentReport) {
      setViewMode('preview');
    }
  };

  const handleSaveAndExit = () => {
    if (currentReport) {
      handleUpdateReport(currentReport);
    }
    setViewMode('list');
  };

  return (
    <div className="space-y-6">
      {viewMode === 'list' && (
        <>
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold">Reports</h1>
            <p className="mt-2 text-muted-foreground">
              Create and manage comprehensive business reports
            </p>
          </div>

          {/* Stats */}
          <div className="grid gap-4 sm:grid-cols-3">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Reports</p>
                    <p className="text-2xl font-bold">{reports.length}</p>
                  </div>
                  <FileText className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">This Month</p>
                    <p className="text-2xl font-bold">
                      {reports.filter((r) => {
                        const monthAgo = Date.now() - 86400000 * 30;
                        return r.createdAt.getTime() > monthAgo;
                      }).length}
                    </p>
                  </div>
                  <Download className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Shared</p>
                    <p className="text-2xl font-bold">0</p>
                  </div>
                  <Share2 className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Report List */}
          <ReportList
            reports={reports}
            onSelectReport={handleSelectReport}
            onCreateNew={handleCreateNew}
            onDelete={handleDeleteReport}
            onDuplicate={handleDuplicateReport}
            onExport={handleExport}
          />
        </>
      )}

      {viewMode === 'builder' && currentReport && (
        <>
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={handleSaveAndExit}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Reports
              </Button>
              <div>
                <h1 className="text-2xl font-bold">Report Builder</h1>
                <p className="text-sm text-muted-foreground">
                  Last saved: {currentReport.updatedAt.toLocaleTimeString()}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleSaveAndExit}>
                <Save className="mr-2 h-4 w-4" />
                Save & Exit
              </Button>
            </div>
          </div>

          {/* Report Builder */}
          <ReportBuilder
            report={currentReport}
            onUpdateReport={handleUpdateReport}
            onPreview={handlePreview}
            onExport={(format) => handleExport(currentReport.id, format as 'pdf' | 'docx')}
          />
        </>
      )}

      {viewMode === 'preview' && currentReport && (
        <ReportPreview
          report={currentReport}
          onClose={() => setViewMode('builder')}
          onExport={(format) => handleExport(currentReport.id, format as 'pdf' | 'docx')}
        />
      )}
    </div>
  );
}

// Made with Bob
