/**
 * Opportunities Chart Component
 * Displays opportunity distribution by category using bar chart
 */

'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { Lightbulb } from 'lucide-react';

// Mock data - replace with real data from API
const mockData = [
  { category: 'Food & Beverage', opportunities: 12, viable: 8 },
  { category: 'Retail', opportunities: 8, viable: 5 },
  { category: 'Services', opportunities: 15, viable: 11 },
  { category: 'Technology', opportunities: 6, viable: 4 },
  { category: 'Healthcare', opportunities: 4, viable: 3 },
  { category: 'Education', opportunities: 7, viable: 5 },
];

interface CustomTooltipProps {
  active?: boolean;
  payload?: any[];
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border bg-background p-3 shadow-lg">
        <p className="mb-2 font-semibold">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
}

export function OpportunitiesChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5" />
          Opportunities by Category
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={mockData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis
              dataKey="category"
              className="text-xs"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis
              className="text-xs"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{
                paddingTop: '20px',
              }}
            />
            <Bar
              dataKey="opportunities"
              fill="hsl(var(--primary))"
              radius={[4, 4, 0, 0]}
              name="Total Opportunities"
            />
            <Bar
              dataKey="viable"
              fill="hsl(142.1 76.2% 36.3%)"
              radius={[4, 4, 0, 0]}
              name="Viable Opportunities"
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

// Made with Bob
