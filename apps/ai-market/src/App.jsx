import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardPage from './pages/DashboardPage';
import PricePage from './pages/PricePage';
import DemandPage from './pages/DemandPage';
import CompetitorsPage from './pages/CompetitorsPage';
import TrendsPage from './pages/TrendsPage';
import OpportunitiesPage from './pages/OpportunitiesPage';
import ReportsPage from './pages/ReportsPage';
import AlertsPage from './pages/AlertsPage';

const pages = {
  dashboard: DashboardPage,
  prices: PricePage,
  demand: DemandPage,
  competitors: CompetitorsPage,
  trends: TrendsPage,
  opportunities: OpportunitiesPage,
  reports: ReportsPage,
  alerts: AlertsPage,
};

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const PageComponent = pages[activePage] || DashboardPage;

  return (
    <>
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
      <main className="main-content">
        <Header activePage={activePage} />
        <PageComponent onNavigate={setActivePage} />
      </main>
    </>
  );
}
