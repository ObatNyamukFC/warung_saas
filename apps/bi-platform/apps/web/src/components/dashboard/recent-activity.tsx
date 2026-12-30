/**
 * Recent Activity Component
 * Displays recent user activities and system events
 */

'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import {
  Map,
  Lightbulb,
  TrendingUp,
  FileText,
  CheckCircle,
  Clock,
  AlertCircle,
} from 'lucide-react';

interface Activity {
  id: string;
  type: 'analysis' | 'opportunity' | 'strategy' | 'report' | 'success' | 'warning';
  title: string;
  description: string;
  timestamp: Date;
}

const iconMap = {
  analysis: Map,
  opportunity: Lightbulb,
  strategy: TrendingUp,
  report: FileText,
  success: CheckCircle,
  warning: AlertCircle,
};

const colorMap = {
  analysis: 'text-blue-600 bg-blue-100',
  opportunity: 'text-yellow-600 bg-yellow-100',
  strategy: 'text-green-600 bg-green-100',
  report: 'text-purple-600 bg-purple-100',
  success: 'text-green-600 bg-green-100',
  warning: 'text-orange-600 bg-orange-100',
};

// Mock data - replace with real data from API
const mockActivities: Activity[] = [
  {
    id: '1',
    type: 'analysis',
    title: 'Market Analysis Completed',
    description: 'Downtown area analysis finished with 3 opportunities found',
    timestamp: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
  },
  {
    id: '2',
    type: 'opportunity',
    title: 'New Opportunity Identified',
    description: 'Coffee shop opportunity in high-traffic area',
    timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
  },
  {
    id: '3',
    type: 'strategy',
    title: 'Strategy Updated',
    description: 'Business strategy refined based on market trends',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
  },
  {
    id: '4',
    type: 'report',
    title: 'Report Generated',
    description: 'Q4 market analysis report is ready for download',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5 hours ago
  },
  {
    id: '5',
    type: 'success',
    title: 'Data Synchronized',
    description: 'All offline changes synced successfully',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
  },
];

function formatTimestamp(date: Date): string {
  const now = Date.now();
  const diff = now - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString();
}

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockActivities.map((activity) => {
            const Icon = iconMap[activity.type];
            const colorClass = colorMap[activity.type];

            return (
              <div key={activity.id} className="flex gap-4">
                <div className={cn('flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg', colorClass)}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium leading-none">{activity.title}</p>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {formatTimestamp(activity.timestamp)}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{activity.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

// Made with Bob
