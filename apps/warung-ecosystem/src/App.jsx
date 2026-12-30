import React, { useState } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import ModuleSwitcher from './shared/components/ModuleSwitcher';
import OfflineIndicator from './shared/components/OfflineIndicator';
import AIChat from './shared/components/AIChat';
import useOffline from './shared/hooks/useOffline';

// Market Module
import MarketSidebar from './modules/market/components/Sidebar';
import MarketHeader from './modules/market/components/Header';
import MarketDashboard from './modules/market/pages/DashboardPage';
import PricePage from './modules/market/pages/PricePage';
import DemandPage from './modules/market/pages/DemandPage';
import CompetitorsPage from './modules/market/pages/CompetitorsPage';
import TrendsPage from './modules/market/pages/TrendsPage';
import OpportunitiesPage from './modules/market/pages/OpportunitiesPage';
import ReportsPage from './modules/market/pages/ReportsPage';
import AlertsPage from './modules/market/pages/AlertsPage';

// Logistik Module
import LogistikSidebar from './modules/logistik/components/Sidebar';
import LogistikHeader from './modules/logistik/components/Header';
import LogistikDashboard from './modules/logistik/pages/Dashboard';
import Orders from './modules/logistik/pages/Orders';
import Routing from './modules/logistik/pages/Routing';
import Inventory from './modules/logistik/pages/Inventory';
import Vehicles from './modules/logistik/pages/Vehicles';
import Drivers from './modules/logistik/pages/Drivers';
import Costs from './modules/logistik/pages/Costs';
import Forecast from './modules/logistik/pages/Forecast';
import LogistikReports from './modules/logistik/pages/Reports';

// Warung Module
import WarungSidebar from './modules/warung/components/Sidebar';
import WarungDashboard from './modules/warung/pages/Dashboard';
import ChatPage from './modules/warung/pages/ChatPage';
import RecipePage from './modules/warung/pages/RecipePage';
import BusinessPage from './modules/warung/pages/BusinessPage';
import SOPPage from './modules/warung/pages/SOPPage';
import ReceiptPage from './modules/warung/pages/ReceiptPage';
import StrategyPage from './modules/warung/pages/StrategyPage';

const marketPages = {
  dashboard: MarketDashboard,
  prices: PricePage,
  demand: DemandPage,
  competitors: CompetitorsPage,
  trends: TrendsPage,
  opportunities: OpportunitiesPage,
  reports: ReportsPage,
  alerts: AlertsPage,
};

function MarketModule() {
  const [activePage, setActivePage] = useState('dashboard');
  const PageComponent = marketPages[activePage] || MarketDashboard;

  return (
    <>
      <MarketSidebar activePage={activePage} onNavigate={setActivePage} />
      <main className="main-content">
        <MarketHeader activePage={activePage} />
        <PageComponent onNavigate={setActivePage} />
      </main>
    </>
  );
}

function LogistikModule() {
  return (
    <div className="app-layout">
      <LogistikSidebar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<LogistikDashboard />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/routing" element={<Routing />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/vehicles" element={<Vehicles />} />
          <Route path="/drivers" element={<Drivers />} />
          <Route path="/costs" element={<Costs />} />
          <Route path="/forecast" element={<Forecast />} />
          <Route path="/reports" element={<LogistikReports />} />
        </Routes>
      </main>
    </div>
  );
}

function WarungModule() {
  return (
    <div className="app-layout">
      <WarungSidebar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<WarungDashboard />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/recipe" element={<RecipePage />} />
          <Route path="/business" element={<BusinessPage />} />
          <Route path="/sop" element={<SOPPage />} />
          <Route path="/receipt" element={<ReceiptPage />} />
          <Route path="/strategy" element={<StrategyPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  const isOffline = useOffline();
  const location = useLocation();

  // Determine active module from URL
  const getActiveModule = () => {
    if (location.pathname.startsWith('/logistik')) return 'logistik';
    if (location.pathname.startsWith('/market')) return 'market';
    if (location.pathname.startsWith('/warung')) return 'warung';
    return 'home';
  };

  return (
    <>
      {isOffline && <OfflineIndicator />}
      <ModuleSwitcher activeModule={getActiveModule()} />
      <AIChat module={getActiveModule() === 'home' ? 'general' : getActiveModule()} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/market" element={<MarketModule />} />
        <Route path="/logistik/*" element={<LogistikModule />} />
        <Route path="/warung/*" element={<WarungModule />} />
      </Routes>
    </>
  );
}

function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <div className="home-hero">
        <div className="home-glow" />
        <h1 className="home-title">
          <span className="home-logo">🏪</span>
          Warung Ecosystem
        </h1>
        <p className="home-subtitle">
          Platform PWA terpadu untuk manajemen warung, market intelligence, dan logistik supply chain Indonesia
        </p>
        <div className="home-badge">
          <span className="pulse-dot" /> PWA • Offline Ready • Real-time Sync
        </div>
      </div>

      <div className="home-modules">
        <div className="module-card market-card" onClick={() => navigate('/market')}>
          <div className="module-icon">📊</div>
          <h2>Market Intelligence</h2>
          <p>Price tracking, demand analysis, competitor monitoring, dan market trends</p>
          <div className="module-stats">
            <span>8 Dashboard</span>
            <span>542 Produk</span>
            <span>12 Region</span>
          </div>
          <div className="module-enter">Masuk →</div>
        </div>

        <div className="module-card logistik-card" onClick={() => navigate('/logistik')}>
          <div className="module-icon">🚛</div>
          <h2>Logistik & Supply Chain</h2>
          <p>Order management, route optimization, inventory tracking, dan cost analytics</p>
          <div className="module-stats">
            <span>9 Dashboard</span>
            <span>50+ Order</span>
            <span>Real-time Map</span>
          </div>
          <div className="module-enter">Masuk →</div>
        </div>

        <div className="module-card warung-card" onClick={() => navigate('/warung')}>
          <div className="module-icon">🏪</div>
          <h2>Warung OS</h2>
          <p>AI-powered warung management, chat assistant, dan business consulting</p>
          <div className="module-stats">
            <span>AI Chat</span>
            <span>HPP Calculator</span>
            <span>Smart Strategy</span>
          </div>
          <div className="module-enter">Masuk →</div>
        </div>
      </div>
    </div>
  );
}
