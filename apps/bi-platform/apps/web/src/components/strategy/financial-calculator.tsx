/**
 * Financial Projections Calculator Component
 * Interactive calculator for startup costs, revenue projections, and ROI
 */

'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Calculator,
  Download,
  Plus,
  Trash2,
  AlertCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

export interface FinancialProjections {
  startupCosts: CostItem[];
  monthlyExpenses: CostItem[];
  assumptions: Assumptions;
}

export interface CostItem {
  id: string;
  category: string;
  description: string;
  amount: number;
}

export interface Assumptions {
  averageTransactionValue: number;
  monthlyCustomers: number;
  growthRate: number;
  profitMargin: number;
}

interface FinancialCalculatorProps {
  projections: FinancialProjections;
  onUpdateProjections: (projections: FinancialProjections) => void;
}

const costCategories = [
  'Equipment & Tools',
  'Inventory',
  'Marketing',
  'Legal & Permits',
  'Technology',
  'Rent & Utilities',
  'Salaries',
  'Insurance',
  'Other',
];

export function FinancialCalculator({
  projections,
  onUpdateProjections,
}: FinancialCalculatorProps) {
  const [activeTab, setActiveTab] = React.useState<'costs' | 'revenue' | 'analysis'>('costs');

  const calculateTotalStartupCosts = () => {
    return projections.startupCosts.reduce((total, item) => total + item.amount, 0);
  };

  const calculateMonthlyExpenses = () => {
    return projections.monthlyExpenses.reduce((total, item) => total + item.amount, 0);
  };

  const calculateMonthlyRevenue = () => {
    return projections.assumptions.averageTransactionValue * projections.assumptions.monthlyCustomers;
  };

  const calculateBreakEvenMonth = () => {
    const totalStartup = calculateTotalStartupCosts();
    const monthlyExpense = calculateMonthlyExpenses();
    const monthlyRevenue = calculateMonthlyRevenue();
    const monthlyProfit = monthlyRevenue * (projections.assumptions.profitMargin / 100) - monthlyExpense;
    
    if (monthlyProfit <= 0) return null;
    return Math.ceil(totalStartup / monthlyProfit);
  };

  const generateRevenueData = () => {
    const data = [];
    const { averageTransactionValue, monthlyCustomers, growthRate } = projections.assumptions;

    for (let month = 1; month <= 12; month++) {
      const baseRevenue = averageTransactionValue * monthlyCustomers * Math.pow(1 + growthRate / 100, month - 1);
      data.push({
        month: `M${month}`,
        pessimistic: Math.round(baseRevenue * 0.7),
        realistic: Math.round(baseRevenue),
        optimistic: Math.round(baseRevenue * 1.3),
      });
    }

    return data;
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleAddCost = (type: 'startup' | 'monthly') => {
    const newCost: CostItem = {
      id: Date.now().toString(),
      category: costCategories[0],
      description: 'New item',
      amount: 0,
    };

    const key = type === 'startup' ? 'startupCosts' : 'monthlyExpenses';
    onUpdateProjections({
      ...projections,
      [key]: [...projections[key], newCost],
    });
  };

  const handleUpdateCost = (
    type: 'startup' | 'monthly',
    id: string,
    field: keyof CostItem,
    value: string | number
  ) => {
    const key = type === 'startup' ? 'startupCosts' : 'monthlyExpenses';
    const updated = projections[key].map((item) =>
      item.id === id ? { ...item, [field]: value } : item
    );

    onUpdateProjections({
      ...projections,
      [key]: updated,
    });
  };

  const handleRemoveCost = (type: 'startup' | 'monthly', id: string) => {
    const key = type === 'startup' ? 'startupCosts' : 'monthlyExpenses';
    onUpdateProjections({
      ...projections,
      [key]: projections[key].filter((item) => item.id !== id),
    });
  };

  const handleUpdateAssumption = (field: keyof Assumptions, value: number) => {
    onUpdateProjections({
      ...projections,
      assumptions: {
        ...projections.assumptions,
        [field]: value,
      },
    });
  };

  const revenueData = generateRevenueData();
  const breakEvenMonth = calculateBreakEvenMonth();

  const renderCostTable = (type: 'startup' | 'monthly') => {
    const costs = type === 'startup' ? projections.startupCosts : projections.monthlyExpenses;
    const title = type === 'startup' ? 'Startup Costs' : 'Monthly Operating Expenses';

    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>{title}</CardTitle>
            <Button size="sm" onClick={() => handleAddCost(type)}>
              <Plus className="mr-2 h-4 w-4" />
              Add Item
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {costs.map((cost) => (
              <div key={cost.id} className="grid grid-cols-12 gap-2 items-center">
                <select
                  value={cost.category}
                  onChange={(e) => handleUpdateCost(type, cost.id, 'category', e.target.value)}
                  className="col-span-3 rounded-md border bg-background px-3 py-2 text-sm"
                >
                  {costCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={cost.description}
                  onChange={(e) => handleUpdateCost(type, cost.id, 'description', e.target.value)}
                  placeholder="Description"
                  className="col-span-5 rounded-md border bg-background px-3 py-2 text-sm"
                />
                <input
                  type="number"
                  value={cost.amount}
                  onChange={(e) => handleUpdateCost(type, cost.id, 'amount', parseFloat(e.target.value) || 0)}
                  placeholder="Amount"
                  className="col-span-3 rounded-md border bg-background px-3 py-2 text-sm"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="col-span-1"
                  onClick={() => handleRemoveCost(type, cost.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
            <div className="mt-4 flex justify-between border-t pt-4">
              <span className="font-semibold">Total:</span>
              <span className="text-lg font-bold">
                {formatCurrency(type === 'startup' ? calculateTotalStartupCosts() : calculateMonthlyExpenses())}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Financial Projections</h2>
          <p className="mt-2 text-muted-foreground">
            Calculate startup costs, monthly expenses, and revenue projections
          </p>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Startup Costs</p>
                <p className="text-2xl font-bold">{formatCurrency(calculateTotalStartupCosts())}</p>
              </div>
              <DollarSign className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Monthly Expenses</p>
                <p className="text-2xl font-bold">{formatCurrency(calculateMonthlyExpenses())}</p>
              </div>
              <TrendingDown className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Monthly Revenue</p>
                <p className="text-2xl font-bold">{formatCurrency(calculateMonthlyRevenue())}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Break-Even</p>
                <p className="text-2xl font-bold">
                  {breakEvenMonth ? `${breakEvenMonth} mo` : 'N/A'}
                </p>
              </div>
              <Calculator className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b">
        <Button
          variant={activeTab === 'costs' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('costs')}
        >
          Costs
        </Button>
        <Button
          variant={activeTab === 'revenue' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('revenue')}
        >
          Revenue
        </Button>
        <Button
          variant={activeTab === 'analysis' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('analysis')}
        >
          Analysis
        </Button>
      </div>

      {/* Tab Content */}
      {activeTab === 'costs' && (
        <div className="space-y-4">
          {renderCostTable('startup')}
          {renderCostTable('monthly')}
        </div>
      )}

      {activeTab === 'revenue' && (
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Assumptions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Average Transaction Value (Rp)
                  </label>
                  <input
                    type="number"
                    value={projections.assumptions.averageTransactionValue}
                    onChange={(e) =>
                      handleUpdateAssumption('averageTransactionValue', parseFloat(e.target.value) || 0)
                    }
                    className="w-full rounded-md border bg-background px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Monthly Customers
                  </label>
                  <input
                    type="number"
                    value={projections.assumptions.monthlyCustomers}
                    onChange={(e) =>
                      handleUpdateAssumption('monthlyCustomers', parseFloat(e.target.value) || 0)
                    }
                    className="w-full rounded-md border bg-background px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Monthly Growth Rate (%)
                  </label>
                  <input
                    type="number"
                    value={projections.assumptions.growthRate}
                    onChange={(e) =>
                      handleUpdateAssumption('growthRate', parseFloat(e.target.value) || 0)
                    }
                    className="w-full rounded-md border bg-background px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Profit Margin (%)
                  </label>
                  <input
                    type="number"
                    value={projections.assumptions.profitMargin}
                    onChange={(e) =>
                      handleUpdateAssumption('profitMargin', parseFloat(e.target.value) || 0)
                    }
                    className="w-full rounded-md border bg-background px-3 py-2"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>12-Month Revenue Projection</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => formatCurrency(value as number)} />
                  <Legend />
                  <Line type="monotone" dataKey="pessimistic" stroke="#ef4444" name="Pessimistic" />
                  <Line type="monotone" dataKey="realistic" stroke="#3b82f6" name="Realistic" />
                  <Line type="monotone" dataKey="optimistic" stroke="#22c55e" name="Optimistic" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'analysis' && (
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Financial Analysis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border p-4">
                  <p className="mb-2 text-sm font-medium">ROI Timeline</p>
                  <p className="text-2xl font-bold">
                    {breakEvenMonth ? `${breakEvenMonth} months` : 'Not profitable'}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Time to recover initial investment
                  </p>
                </div>
                <div className="rounded-lg border p-4">
                  <p className="mb-2 text-sm font-medium">Year 1 Profit</p>
                  <p className="text-2xl font-bold">
                    {formatCurrency(
                      (calculateMonthlyRevenue() * (projections.assumptions.profitMargin / 100) -
                        calculateMonthlyExpenses()) *
                        12
                    )}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Estimated annual profit
                  </p>
                </div>
              </div>

              {!breakEvenMonth && (
                <div className="flex items-start gap-3 rounded-lg border border-orange-200 bg-orange-50 p-4">
                  <AlertCircle className="h-5 w-5 flex-shrink-0 text-orange-600" />
                  <div>
                    <p className="font-medium text-orange-900">Warning: Negative Cash Flow</p>
                    <p className="text-sm text-orange-700">
                      Your monthly expenses exceed projected revenue. Consider reducing costs or increasing revenue assumptions.
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

// Made with Bob
