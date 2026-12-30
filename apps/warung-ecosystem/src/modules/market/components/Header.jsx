import React from 'react';

const pageTitles = {
  dashboard: { title: 'Dashboard', subtitle: 'Market overview & key metrics' },
  alerts: { title: 'Alerts Center', subtitle: 'Real-time market notifications' },
  prices: { title: 'Price Tracking', subtitle: 'Price benchmarking across regions' },
  demand: { title: 'Demand Analysis', subtitle: 'Regional & category demand insights' },
  competitors: { title: 'Competitor Intelligence', subtitle: 'Monitor competitor activity' },
  trends: { title: 'Market Trends', subtitle: 'Emerging opportunities & patterns' },
  opportunities: { title: 'Opportunities', subtitle: 'Actionable business opportunities' },
  reports: { title: 'Industry Reports', subtitle: 'Comprehensive market analysis' },
};

export default function Header({ activePage }) {
  const info = pageTitles[activePage] || pageTitles.dashboard;
  return (
    <header className="header">
      <div className="header-left">
        <div>
          <h2>{info.title}</h2>
          <div className="subtitle">{info.subtitle}</div>
        </div>
      </div>
      <div className="header-right">
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input className="search-input" placeholder="Cari produk, kompetitor..." />
        </div>
        <button className="header-btn">
          <span className="alert-dot"></span> 4 Alerts
        </button>
        <button className="header-btn primary">+ Generate Report</button>
      </div>
    </header>
  );
}
