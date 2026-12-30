/**
 * Script to remove unused imports from TypeScript files
 * Run with: node fix-unused-imports.js
 */

const fs = require('fs');
const path = require('path');

const filesToFix = [
  'src/app/(auth)/verify-email/page.tsx',
  'src/app/api/auth/logout/route.ts',
  'src/app/dashboard/analyze/page.tsx',
  'src/app/dashboard/opportunities/page.tsx',
  'src/app/dashboard/reports/page.tsx',
  'src/app/dashboard/strategy/page.tsx',
  'src/components/analyze/analysis-results.tsx',
  'src/components/dashboard/quick-actions.tsx',
  'src/components/maps/interactive-map.tsx',
  'src/components/opportunities/gap-opportunity-card.tsx',
  'src/components/opportunities/opportunities-list.tsx',
  'src/components/opportunities/opportunity-detail-view.tsx',
  'src/components/reports/report-builder.tsx',
  'src/components/reports/report-preview.tsx',
  'src/components/strategy/financial-calculator.tsx',
  'src/components/strategy/implementation-timeline.tsx',
  'src/components/strategy/swot-analysis.tsx',
  'src/hooks/use-sync.ts',
  'src/lib/api.ts',
];

const unusedImports = {
  'src/app/(auth)/verify-email/page.tsx': ['Link'],
  'src/app/api/auth/logout/route.ts': ['request'],
  'src/app/dashboard/analyze/page.tsx': ['cn'],
  'src/app/dashboard/opportunities/page.tsx': ['Filter'],
  'src/app/dashboard/reports/page.tsx': ['Badge', 'ReportSection'],
  'src/app/dashboard/strategy/page.tsx': ['CostItem', 'Assumptions', 'TimelineTask'],
  'src/components/analyze/analysis-results.tsx': ['DollarSign'],
  'src/components/dashboard/quick-actions.tsx': ['Plus'],
  'src/components/maps/interactive-map.tsx': ['Square', 'mapInstance', 'handleMapClick', 'getMarkerColor'],
  'src/components/opportunities/gap-opportunity-card.tsx': ['TrendingUp'],
  'src/components/opportunities/opportunities-list.tsx': ['CardHeader', 'CardTitle', 'Users', 'cn'],
  'src/components/opportunities/opportunity-detail-view.tsx': ['TrendingUp', 'Calendar'],
  'src/components/reports/report-builder.tsx': ['MapPin'],
  'src/components/reports/report-preview.tsx': ['Badge', 'cn', 'entire import from lucide-react'],
  'src/components/strategy/financial-calculator.tsx': ['Badge', 'cn', 'BarChart', 'Bar'],
  'src/components/strategy/implementation-timeline.tsx': ['Calendar'],
  'src/components/strategy/swot-analysis.tsx': ['Edit'],
  'src/hooks/use-sync.ts': ['useState', 'db', 'endpoints'],
  'src/lib/api.ts': ['onProgress'],
};

console.log('Unused imports that need manual review:');
console.log('==========================================\n');

Object.entries(unusedImports).forEach(([file, imports]) => {
  console.log(`${file}:`);
  imports.forEach(imp => console.log(`  - ${imp}`));
  console.log('');
});

console.log('\nNote: These need to be removed manually or the code using them needs to be implemented.');
console.log('Run: pnpm type-check to see remaining errors after fixes.');

// Made with Bob
