import React from 'react';

const navSections = [
  {
    title: 'Overview',
    items: [
      { id: 'dashboard', icon: '📊', label: 'Dashboard' },
      { id: 'alerts', icon: '🔔', label: 'Alerts', badge: 4 },
    ],
  },
  {
    title: 'Intelligence',
    items: [
      { id: 'prices', icon: '💰', label: 'Price Tracking' },
      { id: 'demand', icon: '📈', label: 'Demand Analysis' },
      { id: 'competitors', icon: '🏢', label: 'Competitors' },
      { id: 'trends', icon: '🔥', label: 'Market Trends' },
    ],
  },
  {
    title: 'Insights',
    items: [
      { id: 'opportunities', icon: '🎯', label: 'Opportunities' },
      { id: 'reports', icon: '📋', label: 'Industry Reports' },
    ],
  },
];

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar market-sidebar">
      <div className="sidebar-brand">
        <div className="logo">AI</div>
        <div>
          <h1>Market Intel</h1>
          <span>Intelligence Platform</span>
        </div>
      </div>
      <nav className="sidebar-nav">
        {navSections.map((section) => (
          <div className="nav-section" key={section.title}>
            <div className="nav-section-title">{section.title}</div>
            {section.items.map((item) => (
              <div
                key={item.id}
                className={`nav-item ${activePage === item.id ? 'active' : ''}`}
                onClick={() => onNavigate(item.id)}
              >
                <span className="icon">{item.icon}</span>
                {item.label}
                {item.badge && <span className="nav-badge">{item.badge}</span>}
              </div>
            ))}
          </div>
        ))}
      </nav>
    </aside>
  );
}
