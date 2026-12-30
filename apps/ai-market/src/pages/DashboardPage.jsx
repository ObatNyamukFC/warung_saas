import React from 'react';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, ArcElement, BarElement, Tooltip, Legend, Filler,
} from 'chart.js';
import { dashboardStats, macroIndicators, alerts, marketTrends, demandByCategory } from '../data/marketData';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, BarElement, Tooltip, Legend, Filler);

const chartOpts = {
  responsive: true, maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748b', font: { size: 11 } } },
    y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748b', font: { size: 11 } } },
  },
};

export default function DashboardPage({ onNavigate }) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

  const priceLineData = {
    labels: months,
    datasets: [
      {
        label: 'FMCG Index', data: [100, 102, 104, 106, 108, 112],
        borderColor: '#6366f1', backgroundColor: 'rgba(99,102,241,0.1)',
        fill: true, tension: 0.4, borderWidth: 2, pointRadius: 3,
      },
      {
        label: 'F&B Index', data: [100, 103, 106, 110, 114, 118],
        borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,0.1)',
        fill: true, tension: 0.4, borderWidth: 2, pointRadius: 3,
      },
    ],
  };

  const categoryDoughnut = {
    labels: demandByCategory.map((d) => d.category),
    datasets: [{
      data: demandByCategory.map((d) => d.share),
      backgroundColor: ['#6366f1', '#10b981', '#f59e0b', '#3b82f6', '#8b5cf6'],
      borderWidth: 0, hoverOffset: 8,
    }],
  };

  const demandBar = {
    labels: months,
    datasets: [{
      label: 'Total Demand (K)',
      data: [280, 295, 310, 330, 350, 370],
      backgroundColor: 'rgba(99,102,241,0.6)',
      borderRadius: 6, borderSkipped: false,
    }],
  };

  const stats = [
    { label: 'Products Tracked', value: dashboardStats.productsTracked.toLocaleString(), icon: '📦', change: '+24 this week', up: true },
    { label: 'Regions Monitored', value: dashboardStats.regionsMonitored, icon: '🗺️', change: dashboardStats.topGrowthRegion, up: true },
    { label: 'Active Alerts', value: dashboardStats.alertsActive, icon: '🔔', change: '3 high priority', up: false },
    { label: 'Avg Price Change', value: dashboardStats.avgPriceChange, icon: '💹', change: 'vs last month', up: true },
    { label: 'Market Sentiment', value: `${dashboardStats.marketSentiment}/100`, icon: '🧠', change: 'Bullish', up: true },
    { label: 'Competitors Watched', value: dashboardStats.competitorsWatched, icon: '🏢', change: '5 high threat', up: false },
  ];

  const alertIcons = { price: '💰', competitor: '🏢', trend: '🔥', opportunity: '🎯', macro: '📊' };

  return (
    <div className="page">
      <div className="stats-grid">
        {stats.map((s, i) => (
          <div className={`stat-card animate-in delay-${i + 1}`} key={i}>
            <div className="icon-bg" style={{ background: 'var(--bg-glass)' }}>{s.icon}</div>
            <div className="label">{s.label}</div>
            <div className="value">{s.value}</div>
            <div className={`change ${s.up ? 'up' : 'down'}`}>
              {s.up ? '↑' : '⚠'} {s.change}
            </div>
          </div>
        ))}
      </div>

      <div className="macro-grid" style={{ marginBottom: 24 }}>
        {macroIndicators.map((m, i) => (
          <div className="macro-item animate-in" key={i}>
            <div className="name">{m.name}</div>
            <div className="val">{m.value}</div>
            <div className={`trend-indicator trend-${m.trend === 'up' ? 'up' : m.trend === 'down' ? 'down' : 'stable'}`}>
              {m.trend === 'up' ? '▲' : m.trend === 'down' ? '▼' : '●'} {m.impact}
            </div>
          </div>
        ))}
      </div>

      <div className="grid-23">
        <div className="card animate-in">
          <div className="card-header">
            <h3>📈 Price Index Trend (6 Months)</h3>
          </div>
          <div className="card-body">
            <div className="chart-container">
              <Line data={priceLineData} options={{ ...chartOpts, plugins: { ...chartOpts.plugins, legend: { display: true, labels: { color: '#94a3b8', font: { size: 11 } } } } }} />
            </div>
          </div>
        </div>

        <div className="card animate-in">
          <div className="card-header">
            <h3>🔔 Recent Alerts</h3>
            <button className="header-btn" onClick={() => onNavigate('alerts')} style={{ fontSize: 11 }}>View All</button>
          </div>
          <div className="card-body" style={{ padding: 0 }}>
            {alerts.slice(0, 5).map((a) => (
              <div className={`alert-item ${!a.read ? 'unread' : ''}`} key={a.id}>
                <div className={`alert-icon ${a.type}`}>{alertIcons[a.type]}</div>
                <div>
                  <div className="alert-title">{a.title}</div>
                  <div className="alert-time">{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card animate-in">
          <div className="card-header"><h3>📊 Demand Growth (Monthly)</h3></div>
          <div className="card-body">
            <div className="chart-container"><Bar data={demandBar} options={chartOpts} /></div>
          </div>
        </div>
        <div className="card animate-in">
          <div className="card-header"><h3>🧩 Category Distribution</h3></div>
          <div className="card-body">
            <div className="chart-container" style={{ maxWidth: 280, margin: '0 auto' }}>
              <Doughnut data={categoryDoughnut} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8', font: { size: 11 }, padding: 16 } } } }} />
            </div>
          </div>
        </div>
      </div>

      <div className="card animate-in">
        <div className="card-header">
          <h3>🔥 Top Market Trends</h3>
          <button className="header-btn" onClick={() => onNavigate('trends')} style={{ fontSize: 11 }}>Explore All</button>
        </div>
        <div className="card-body">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
            {marketTrends.slice(0, 3).map((t) => (
              <div className="trend-card" key={t.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{t.title}</h4>
                    <span className={`badge ${t.impact === 'high' ? 'red' : t.impact === 'medium' ? 'yellow' : 'blue'}`}>
                      {t.impact} impact
                    </span>
                  </div>
                </div>
                <div className="trend-score-bar">
                  <div className="bar"><div className="fill" style={{ width: `${t.trendScore}%`, background: t.trendScore > 85 ? 'linear-gradient(90deg,#6366f1,#a855f7)' : 'linear-gradient(90deg,#3b82f6,#06b6d4)' }}></div></div>
                  <span className="score">{t.trendScore}</span>
                </div>
                <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{t.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
