# Business Intelligence Platform - Web App Implementation Guide

## 📋 Project Overview

Comprehensive Next.js 14 web application dengan 7 halaman utama, authentication system, offline capability, dan PWA support.

## 🏗️ Architecture

### Technology Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **State Management**: Zustand + TanStack Query
- **Forms**: React Hook Form + Zod
- **Authentication**: NextAuth.js
- **Offline Storage**: IndexedDB (via idb)
- **Maps**: Leaflet + React Leaflet
- **Charts**: Recharts
- **Icons**: Lucide React

### Project Structure
```
apps/web/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/            # Auth layout group
│   │   │   ├── login/         # Login page
│   │   │   └── signup/        # Signup page
│   │   ├── (dashboard)/       # Dashboard layout group
│   │   │   ├── dashboard/     # Dashboard page
│   │   │   ├── analyze/       # Market analysis
│   │   │   ├── opportunities/ # Opportunities list
│   │   │   ├── strategy/      # Strategy generator
│   │   │   ├── reports/       # Reports library
│   │   │   └── settings/      # Settings page
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Landing page
│   │   └── globals.css        # Global styles
│   ├── components/            # React components
│   │   ├── ui/               # shadcn/ui components
│   │   ├── auth/             # Auth components
│   │   ├── dashboard/        # Dashboard components
│   │   ├── charts/           # Chart components
│   │   ├── maps/             # Map components
│   │   └── shared/           # Shared components
│   ├── lib/                  # Utilities
│   │   ├── utils.ts          # Helper functions
│   │   ├── api.ts            # API client
│   │   ├── db.ts             # IndexedDB wrapper
│   │   ├── auth.ts           # Auth utilities
│   │   └── validations.ts    # Zod schemas
│   ├── hooks/                # Custom React hooks
│   │   ├── use-auth.ts       # Auth hook
│   │   ├── use-offline.ts    # Offline detection
│   │   ├── use-sync.ts       # Data sync hook
│   │   └── use-toast.ts      # Toast notifications
│   ├── store/                # Zustand stores
│   │   ├── auth-store.ts     # Auth state
│   │   ├── ui-store.ts       # UI state
│   │   └── sync-store.ts     # Sync state
│   └── types/                # TypeScript types
│       ├── auth.ts           # Auth types
│       ├── api.ts            # API types
│       └── index.ts          # Exported types
├── public/                   # Static assets
│   ├── icons/               # PWA icons
│   ├── images/              # Images
│   └── manifest.json        # PWA manifest
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

## 🔐 1. Authentication System

### Login Page (`/login`)

**Features:**
- Email/password authentication
- Social login (Google, GitHub)
- Remember me functionality
- Password reset link
- Offline capability detection
- Form validation with Zod
- Loading states
- Error handling

**Implementation:**
```typescript
// app/(auth)/login/page.tsx
- Email/password form with validation
- Social login buttons
- Remember me checkbox
- Forgot password link
- Redirect after login
- Offline mode indicator

// Components:
- LoginForm component
- SocialLoginButtons component
- OfflineIndicator component
```

### Signup Page (`/signup`)

**Features:**
- Registration form (email, password, confirm password)
- Business details collection
- Terms & conditions acceptance
- Email verification flow
- Automatic login after registration
- Progressive form with steps
- Real-time validation

**Implementation:**
```typescript
// app/(auth)/signup/page.tsx
- Multi-step registration form
- Business information fields
- Terms acceptance
- Email verification
- Auto-login on success

// Components:
- SignupForm component
- StepIndicator component
- BusinessDetailsForm component
- TermsCheckbox component
```

## 📊 2. Dashboard Page (`/dashboard`)

### Overview Cards
- Total opportunities count
- Active strategies count
- Market trends indicator
- Recent reports count

### Real-time Sync Status
- Online/offline indicator
- Last sync timestamp
- Pending changes count
- Sync progress bar

### Quick Actions
- Start market analysis
- View opportunities
- Generate strategy
- Create report

### Recent Activity Feed
- Latest analyses
- New opportunities
- Strategy updates
- Report generations

### Interactive Charts
- Revenue trends (line chart)
- Opportunity distribution (pie chart)
- Market performance (bar chart)
- Growth metrics (area chart)

**Implementation:**
```typescript
// app/(dashboard)/dashboard/page.tsx
- Grid layout with cards
- Real-time data updates
- Chart components
- Activity feed
- Quick action buttons

// Components:
- DashboardCard component
- SyncStatus component
- QuickActions component
- ActivityFeed component
- DashboardCharts component
```

## 🗺️ 3. Market Analysis Page (`/analyze`)

### Multi-step Wizard
1. Location selection (map or manual)
2. Industry filters
3. Timeframe options
4. Analysis parameters

### Interactive Map
- Leaflet integration
- Location markers
- Heatmap overlay
- Competitor pins
- Radius selector

### Data Visualization
- Market size charts
- Competitor analysis graphs
- Trend indicators
- Demographic data

### Competitor Analysis
- Comparison tables
- SWOT analysis
- Market share visualization
- Proximity analysis

### Export Functionality
- PDF export
- CSV export
- JSON export
- Share link generation

**Implementation:**
```typescript
// app/(dashboard)/analyze/page.tsx
- Wizard component with steps
- Map integration
- Chart components
- Export buttons
- Offline caching

// Components:
- AnalysisWizard component
- LocationMap component
- CompetitorTable component
- MarketCharts component
- ExportMenu component
```

## 💡 4. Opportunities Page (`/opportunities`)

### Features
- Filterable list (status, type, location, value)
- Sortable columns
- Search functionality
- Card-based layout
- Detailed view modal
- Priority ranking
- Action buttons (save, share, generate strategy)
- Pagination/infinite scroll
- Bulk actions

**Implementation:**
```typescript
// app/(dashboard)/opportunities/page.tsx
- Filter sidebar
- Opportunity cards grid
- Search bar
- Sort dropdown
- Detail modal
- Action buttons

// Components:
- OpportunityCard component
- FilterSidebar component
- OpportunityDetail component
- BulkActions component
- SearchBar component
```

## 🎯 5. Strategy Generator Page (`/strategy`)

### Features
- AI-powered generation form
- Template selection
- Step-by-step builder
- Real-time preview
- SWOT analysis integration
- Action plan timeline
- Resource calculator
- Export options
- Version history
- Offline drafting

**Implementation:**
```typescript
// app/(dashboard)/strategy/page.tsx
- Strategy form
- Template selector
- Timeline builder
- SWOT matrix
- Resource calculator
- Preview panel

// Components:
- StrategyForm component
- TemplateSelector component
- TimelineBuilder component
- SWOTMatrix component
- ResourceCalculator component
- StrategyPreview component
```

## 📄 6. Reports Page (`/reports`)

### Features
- Reports library with categories
- Report generation interface
- Template-based builder
- Scheduled automation
- Interactive visualizations
- Collaborative comments
- Export options (PDF, PPT, Word, Excel)
- Sharing with permissions
- Offline viewing
- Analytics tracking

**Implementation:**
```typescript
// app/(dashboard)/reports/page.tsx
- Reports grid
- Category filters
- Report builder
- Schedule settings
- Export menu
- Share dialog

// Components:
- ReportCard component
- ReportBuilder component
- ScheduleForm component
- ExportDialog component
- ShareDialog component
- ReportViewer component
```

## ⚙️ 7. Settings Page (`/settings`)

### Tabs
1. **Profile**: Avatar, personal info, business details
2. **Account**: Email, password, 2FA, connected accounts
3. **Notifications**: Email, push, in-app preferences
4. **Privacy**: Data sharing, visibility controls
5. **Data & Sync**: Sync frequency, offline retention, cache
6. **Appearance**: Theme, language, display density
7. **Integrations**: API keys, connected services, webhooks
8. **Billing**: Subscription, payment methods
9. **Advanced**: Data export, account deletion

**Implementation:**
```typescript
// app/(dashboard)/settings/page.tsx
- Tabbed interface
- Form sections
- Save buttons
- Confirmation dialogs

// Components:
- SettingsTabs component
- ProfileForm component
- AccountForm component
- NotificationSettings component
- PrivacySettings component
- SyncSettings component
- AppearanceSettings component
- IntegrationsSettings component
- BillingSettings component
```

## 🎨 UI Components (shadcn/ui)

### Core Components
```bash
# Install shadcn/ui components
npx shadcn-ui@latest init
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add input
npx shadcn-ui@latest add label
npx shadcn-ui@latest add select
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add dropdown-menu
npx shadcn-ui@latest add tabs
npx shadcn-ui@latest add toast
npx shadcn-ui@latest add tooltip
npx shadcn-ui@latest add avatar
npx shadcn-ui@latest add checkbox
npx shadcn-ui@latest add progress
npx shadcn-ui@latest add scroll-area
npx shadcn-ui@latest add separator
npx shadcn-ui@latest add switch
npx shadcn-ui@latest add table
npx shadcn-ui@latest add textarea
```

## 🔌 API Integration

### API Client (`lib/api.ts`)
```typescript
- Axios/Fetch wrapper
- Request/response interceptors
- Error handling
- Retry logic
- Offline queue
- Token management
```

### Endpoints
```typescript
// Authentication
POST /api/auth/login
POST /api/auth/signup
POST /api/auth/logout
POST /api/auth/refresh
POST /api/auth/reset-password

// Market Analysis
POST /api/analyze/market
GET /api/analyze/:id
GET /api/analyze/history

// Opportunities
GET /api/opportunities
GET /api/opportunities/:id
POST /api/opportunities
PUT /api/opportunities/:id
DELETE /api/opportunities/:id

// Strategy
POST /api/strategy/generate
GET /api/strategy/:id
PUT /api/strategy/:id
GET /api/strategy/templates

// Reports
GET /api/reports
POST /api/reports/generate
GET /api/reports/:id
DELETE /api/reports/:id
POST /api/reports/:id/export

// User
GET /api/user/profile
PUT /api/user/profile
GET /api/user/settings
PUT /api/user/settings
```

## 💾 Offline Storage (IndexedDB)

### Database Schema
```typescript
// lib/db.ts
const db = {
  users: { keyPath: 'id' },
  opportunities: { keyPath: 'id', indexes: ['status', 'createdAt'] },
  analyses: { keyPath: 'id', indexes: ['locationId', 'createdAt'] },
  strategies: { keyPath: 'id', indexes: ['status', 'createdAt'] },
  reports: { keyPath: 'id', indexes: ['type', 'createdAt'] },
  syncQueue: { keyPath: 'id', indexes: ['status', 'priority'] },
  cache: { keyPath: 'key', indexes: ['expiresAt'] },
};
```

### Sync Strategy
```typescript
// hooks/use-sync.ts
- Background sync on reconnection
- Conflict resolution
- Optimistic updates
- Retry failed operations
- Progress tracking
```

## 🎯 State Management

### Zustand Stores

**Auth Store:**
```typescript
// store/auth-store.ts
interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data) => Promise<void>;
}
```

**UI Store:**
```typescript
// store/ui-store.ts
interface UIStore {
  theme: 'light' | 'dark';
  sidebarOpen: boolean;
  notifications: Notification[];
  toggleSidebar: () => void;
  addNotification: (notification) => void;
}
```

**Sync Store:**
```typescript
// store/sync-store.ts
interface SyncStore {
  isOnline: boolean;
  isSyncing: boolean;
  lastSyncAt: number;
  pendingChanges: number;
  sync: () => Promise<void>;
}
```

## 🧪 Testing

### Unit Tests
```typescript
// __tests__/components/
- Component rendering
- User interactions
- Form validation
- State management

// __tests__/lib/
- Utility functions
- API client
- Database operations
```

### Integration Tests
```typescript
// __tests__/integration/
- Authentication flow
- Data synchronization
- Offline functionality
- Form submissions
```

## 🚀 Deployment

### Build Process
```bash
# Install dependencies
npm install

# Build all packages
npm run build

# Build web app
cd apps/web
npm run build

# Start production server
npm start
```

### Environment Variables
```env
# .env.local
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
NEXT_PUBLIC_APP_URL=https://app.yourdomain.com
NEXTAUTH_URL=https://app.yourdomain.com
NEXTAUTH_SECRET=your-secret-key
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
```

### Deployment Platforms
- **Vercel**: Recommended for Next.js
- **Netlify**: Alternative option
- **AWS Amplify**: For AWS infrastructure
- **Docker**: Self-hosted option

## 📱 PWA Configuration

### Service Worker
```javascript
// public/sw.js
- Cache static assets
- Cache API responses
- Background sync
- Push notifications
- Offline fallback
```

### Manifest
```json
// public/manifest.json
- App name and icons
- Theme colors
- Display mode
- Shortcuts
- Screenshots
```

## ♿ Accessibility

### ARIA Labels
- All interactive elements
- Form inputs
- Buttons and links
- Modal dialogs

### Keyboard Navigation
- Tab order
- Focus management
- Keyboard shortcuts
- Skip links

### Screen Reader Support
- Semantic HTML
- ARIA roles
- Live regions
- Alt text for images

## 📊 Analytics

### Event Tracking
```typescript
// lib/analytics.ts
- Page views
- User interactions
- Form submissions
- Error tracking
- Performance metrics
```

## 🔒 Security

### Best Practices
- HTTPS only
- CSRF protection
- XSS prevention
- SQL injection prevention
- Rate limiting
- Input validation
- Output encoding
- Secure headers

## 📝 Documentation

### User Documentation
- Getting started guide
- Feature tutorials
- FAQ
- Troubleshooting

### Developer Documentation
- API reference
- Component library
- Code examples
- Contributing guide

## 🎓 Next Steps

1. **Install Dependencies**
   ```bash
   cd apps/web
   npm install
   ```

2. **Setup Environment**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your values
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Build for Production**
   ```bash
   npm run build
   npm start
   ```

## 📞 Support

For questions or issues:
- GitHub Issues: https://github.com/yourusername/bip/issues
- Email: support@yourdomain.com
- Discord: https://discord.gg/yourinvite

---

**Status**: Implementation guide complete. Ready for development.