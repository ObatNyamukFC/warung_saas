/**
 * Analysis Results Component
 * Displays comprehensive market analysis results
 */

'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  TrendingUp,
  Users,
  DollarSign,
  MapPin,
  AlertCircle,
  CheckCircle,
  Target,
  BarChart3,
} from 'lucide-react';

export interface AnalysisResult {
  id: string;
  location: string;
  date: Date;
  viabilityScore: number;
  marketSize: string;
  competition: 'low' | 'medium' | 'high';
  demographics: {
    population: number;
    medianAge: number;
    medianIncome: string;
    education: string;
  };
  traffic: {
    footTraffic: 'low' | 'medium' | 'high';
    vehicleTraffic: 'low' | 'medium' | 'high';
    accessibility: number;
  };
  opportunities: number;
  threats: number;
  recommendations: string[];
}

interface AnalysisResultsProps {
  result: AnalysisResult;
}

export function AnalysisResults({ result }: AnalysisResultsProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-destructive';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Poor';
  };

  const getCompetitionBadge = (level: string) => {
    const variants = {
      low: 'success',
      medium: 'warning',
      high: 'destructive',
    };
    return variants[level as keyof typeof variants] || 'default';
  };

  const getTrafficLevel = (level: string) => {
    const levels = {
      low: 33,
      medium: 66,
      high: 100,
    };
    return levels[level as keyof typeof levels] || 0;
  };

  return (
    <div className="space-y-6">
      {/* Overall Score */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Viability Score
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <div className="mb-2 flex items-baseline gap-2">
                <span className={`text-4xl font-bold ${getScoreColor(result.viabilityScore)}`}>
                  {result.viabilityScore}
                </span>
                <span className="text-2xl text-muted-foreground">/100</span>
                <Badge variant={result.viabilityScore >= 60 ? 'success' : 'warning'}>
                  {getScoreLabel(result.viabilityScore)}
                </Badge>
              </div>
              <Progress value={result.viabilityScore} className="h-2" />
              <p className="mt-2 text-sm text-muted-foreground">
                Based on market analysis of {result.location}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
                <BarChart3 className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Market Size</p>
                <p className="text-lg font-semibold">{result.marketSize}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100">
                <Users className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Competition</p>
                <Badge variant={getCompetitionBadge(result.competition) as any}>
                  {result.competition.toUpperCase()}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Opportunities</p>
                <p className="text-lg font-semibold">{result.opportunities}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100">
                <AlertCircle className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Threats</p>
                <p className="text-lg font-semibold">{result.threats}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Demographics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Demographics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-sm text-muted-foreground">Population</p>
              <p className="mt-1 text-lg font-semibold">
                {result.demographics.population.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Median Age</p>
              <p className="mt-1 text-lg font-semibold">{result.demographics.medianAge} years</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Median Income</p>
              <p className="mt-1 text-lg font-semibold">{result.demographics.medianIncome}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Education</p>
              <p className="mt-1 text-lg font-semibold">{result.demographics.education}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Traffic Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Traffic & Accessibility
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium">Foot Traffic</span>
              <span className="text-sm text-muted-foreground">
                {result.traffic.footTraffic.toUpperCase()}
              </span>
            </div>
            <Progress value={getTrafficLevel(result.traffic.footTraffic)} />
          </div>
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium">Vehicle Traffic</span>
              <span className="text-sm text-muted-foreground">
                {result.traffic.vehicleTraffic.toUpperCase()}
              </span>
            </div>
            <Progress value={getTrafficLevel(result.traffic.vehicleTraffic)} />
          </div>
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium">Accessibility Score</span>
              <span className="text-sm text-muted-foreground">
                {result.traffic.accessibility}/100
              </span>
            </div>
            <Progress value={result.traffic.accessibility} />
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {result.recommendations.map((recommendation, index) => (
              <li key={index} className="flex gap-3">
                <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" />
                <span className="text-sm">{recommendation}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}

// Made with Bob
