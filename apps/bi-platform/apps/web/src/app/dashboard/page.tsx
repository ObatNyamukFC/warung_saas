/**
 * Dashboard Page
 * Main dashboard with analytics, charts, and quick actions
 */

'use client';

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { StatCard } from '@/components/dashboard/stat-card';
import { RevenueChart } from '@/components/dashboard/revenue-chart';
import { OpportunitiesChart } from '@/components/dashboard/opportunities-chart';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import { QuickActions } from '@/components/dashboard/quick-actions';
import {
  DollarSign,
  TrendingUp,
  Users,
  Lightbulb,
} from 'lucide-react';

export default function DashboardPage() {
  return (
    <DashboardLayout
      title="Dashboard"
      description="Welcome back! Here's what's happening with your business."
    >
      <div className="space-y-6">
        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Revenue"
            value="$45,231"
            icon={DollarSign}
            trend={{
              value: 12.5,
              label: 'vs last month',
            }}
          />
          <StatCard
            title="Active Opportunities"
            value="24"
            icon={Lightbulb}
            trend={{
              value: 8.2,
              label: 'vs last month',
            }}
          />
          <StatCard
            title="Market Analyses"
            value="156"
            icon={TrendingUp}
            trend={{
              value: 5.4,
              label: 'vs last month',
            }}
          />
          <StatCard
            title="Total Users"
            value="2,845"
            icon={Users}
            trend={{
              value: 3.1,
              label: 'vs last month',
            }}
          />
        </div>

        {/* Charts Row */}
        <div className="grid gap-6 lg:grid-cols-2">
          <RevenueChart />
          <OpportunitiesChart />
        </div>

        {/* Activity and Quick Actions */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <RecentActivity />
          </div>
          <div>
            <QuickActions />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

// Made with Bob
