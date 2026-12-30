/**
 * Quick Actions Component
 * Provides quick access to common actions
 */

'use client';

import * as React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Map,
  Lightbulb,
  TrendingUp,
  FileText,
  Plus,
  Zap,
} from 'lucide-react';

interface QuickAction {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  color: string;
}

const quickActions: QuickAction[] = [
  {
    title: 'New Analysis',
    description: 'Analyze a new market area',
    icon: Map,
    href: '/analyze/new',
    color: 'bg-blue-500 hover:bg-blue-600',
  },
  {
    title: 'Find Opportunities',
    description: 'Discover business opportunities',
    icon: Lightbulb,
    href: '/opportunities',
    color: 'bg-yellow-500 hover:bg-yellow-600',
  },
  {
    title: 'Generate Strategy',
    description: 'Create a business strategy',
    icon: TrendingUp,
    href: '/strategy/new',
    color: 'bg-green-500 hover:bg-green-600',
  },
  {
    title: 'Create Report',
    description: 'Generate a new report',
    icon: FileText,
    href: '/reports/new',
    color: 'bg-purple-500 hover:bg-purple-600',
  },
];

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="h-5 w-5" />
          Quick Actions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 sm:grid-cols-2">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link key={action.href} href={action.href}>
                <Button
                  variant="outline"
                  className="h-auto w-full flex-col items-start gap-2 p-4 text-left hover:border-primary"
                >
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${action.color} text-white`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold">{action.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {action.description}
                    </p>
                  </div>
                </Button>
              </Link>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

// Made with Bob
