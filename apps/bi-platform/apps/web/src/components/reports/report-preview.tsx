/**
 * Report Preview Component
 * Full-screen preview of report before export
 */

'use client';

import * as React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  X,
  Download,
  Share2,
  Printer,
  ZoomIn,
  ZoomOut,
  Maximize2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Report } from './report-builder';

interface ReportPreviewProps {
  report: Report;
  onClose: () => void;
  onExport: (format: 'pdf' | 'docx' | 'html') => void;
}

export function ReportPreview({ report, onClose, onExport }: ReportPreviewProps) {
  const [zoom, setZoom] = React.useState(100);
  const [isFullscreen, setIsFullscreen] = React.useState(false);

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 10, 200));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 10, 50));
  };

  const handlePrint = () => {
    window.print();
  };

  const sortedSections = [...report.sections]
    .filter((section) => section.isVisible)
    .sort((a, b) => a.order - b.order);

  return (
    <div className="fixed inset-0 z-50 bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 border-b bg-background">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
            <div>
              <h2 className="text-lg font-semibold">{report.title}</h2>
              <p className="text-sm text-muted-foreground">{report.description}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Zoom Controls */}
            <div className="flex items-center gap-1 rounded-md border p-1">
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleZoomOut}>
                <ZoomOut className="h-4 w-4" />
              </Button>
              <span className="min-w-[3rem] text-center text-sm">{zoom}%</span>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleZoomIn}>
                <ZoomIn className="h-4 w-4" />
              </Button>
            </div>

            <Button variant="outline" size="sm" onClick={handlePrint}>
              <Printer className="mr-2 h-4 w-4" />
              Print
            </Button>

            <Button variant="outline" size="sm" onClick={() => setIsFullscreen(!isFullscreen)}>
              <Maximize2 className="mr-2 h-4 w-4" />
              {isFullscreen ? 'Exit' : 'Fullscreen'}
            </Button>

            <Button variant="outline" size="sm">
              <Share2 className="mr-2 h-4 w-4" />
              Share
            </Button>

            <Button size="sm" onClick={() => onExport('pdf')}>
              <Download className="mr-2 h-4 w-4" />
              Export PDF
            </Button>
          </div>
        </div>
      </div>

      {/* Preview Content */}
      <div className="overflow-auto p-8" style={{ height: 'calc(100vh - 73px)' }}>
        <div
          className="mx-auto bg-white shadow-lg"
          style={{
            width: `${(210 * zoom) / 100}mm`,
            minHeight: `${(297 * zoom) / 100}mm`,
            transform: `scale(${zoom / 100})`,
            transformOrigin: 'top center',
          }}
        >
          {/* Report Header */}
          <div className="border-b p-12">
            <h1 className="text-4xl font-bold text-gray-900">{report.title}</h1>
            {report.description && (
              <p className="mt-2 text-lg text-gray-600">{report.description}</p>
            )}
            <div className="mt-6 flex items-center gap-4 text-sm text-gray-500">
              <span>Generated: {new Date().toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}</span>
              <span>•</span>
              <span>{sortedSections.length} sections</span>
            </div>
          </div>

          {/* Table of Contents */}
          <div className="border-b p-12">
            <h2 className="mb-6 text-2xl font-bold text-gray-900">Table of Contents</h2>
            <div className="space-y-2">
              {sortedSections.map((section, index) => (
                <div key={section.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-gray-500">{index + 1}.</span>
                    <span className="text-gray-900">{section.title}</span>
                  </div>
                  <span className="text-gray-500">{index + 2}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Report Sections */}
          {sortedSections.map((section, index) => (
            <div key={section.id} className="border-b p-12">
              <div className="mb-6 flex items-center gap-3">
                <span className="text-2xl font-bold text-gray-400">{index + 1}</span>
                <h2 className="text-2xl font-bold text-gray-900">{section.title}</h2>
              </div>
              <div className="prose prose-gray max-w-none">
                {section.content.split('\n').map((paragraph, pIndex) => (
                  <p key={pIndex} className="mb-4 text-gray-700 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ))}

          {/* Report Footer */}
          <div className="p-12 text-center text-sm text-gray-500">
            <p>This report was generated by Business Intelligence Platform</p>
            <p className="mt-1">© {new Date().getFullYear()} All rights reserved</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Made with Bob
