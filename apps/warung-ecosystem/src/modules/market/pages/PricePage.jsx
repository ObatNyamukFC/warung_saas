import React, { useState } from 'react';
import { Line, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Legend, Filler } from 'chart.js';
import { products as initialProducts, priceCategories } from '../data/marketData';
import useIndexedDB from '../../../shared/hooks/useIndexedDB';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Legend, Filler);

const chartOpts = {
  responsive: true, maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748b', font: { size: 11 } } },
    y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748b', font: { size: 11 } } },
  },
};

const fmt = (n) => new Intl.NumberFormat('id-ID').format(n);

export default function PricePage() {
  const { data: productsList, loading } = useIndexedDB('market_products', initialProducts, '/api/market/products');
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  const filtered = filter === 'all' ? productsList : productsList.filter((p) => p.category === filter);
  const detail = selected !== null ? productsList.find((p) => p.id === selected) : null;

  return (
    <div className="page">
      {/* Filter Pills */}
      <div className="filter-pills">
        <button className={`filter-pill ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All Products</button>
        {priceCategories.map((c) => (
          <button key={c.id} className={`filter-pill ${filter === c.id ? 'active' : ''}`} onClick={() => setFilter(c.id)}>
            {c.icon} {c.name}
          </button>
        ))}
      </div>

      {/* Stats */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {[
          { label: 'Products Tracked', value: productsList.length, icon: '📦' },
          { label: 'Avg Price Change', value: '+2.4%', icon: '📈' },
          { label: 'Highest Volatility', value: 'Gula Pasir', icon: '⚡' },
          { label: 'Regions Covered', value: '6', icon: '🗺️' },
        ].map((s, i) => (
          <div className={`stat-card animate-in delay-${i + 1}`} key={i}>
            <div className="icon-bg" style={{ background: 'var(--bg-glass)' }}>{s.icon}</div>
            <div className="label">{s.label}</div>
            <div className="value" style={{ fontSize: 22 }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Product Detail Panel */}
      {detail && (
        <div className="detail-panel animate-in">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
            <div>
              <h2>{detail.name}</h2>
              <span className={`badge ${detail.trend === 'up' ? 'green' : 'red'}`}>
                {detail.trend === 'up' ? '↑' : '↓'} {Math.abs(detail.trendPercent)}% (30 hari)
              </span>
            </div>
            <button className="header-btn" onClick={() => setSelected(null)}>✕ Close</button>
          </div>
          <div className="grid-2">
            <div>
              <div className="chart-container">
                <Line data={{
                  labels: detail.priceHistory.map((h) => h.month),
                  datasets: [{
                    data: detail.priceHistory.map((h) => h.price),
                    borderColor: '#6366f1', backgroundColor: 'rgba(99,102,241,0.1)',
                    fill: true, tension: 0.4, borderWidth: 2, pointRadius: 4,
                  }],
                }} options={{ ...chartOpts, scales: { ...chartOpts.scales, y: { ...chartOpts.scales.y, ticks: { ...chartOpts.scales.y.ticks, callback: (v) => `Rp ${fmt(v)}` } } } }} />
              </div>
            </div>
            <div>
              <h4 style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>📍 Harga per Region</h4>
              <div className="region-list">
                {Object.entries(detail.prices).map(([region, price]) => {
                  const diff = ((price - detail.currentPrice) / detail.currentPrice * 100).toFixed(1);
                  return (
                    <div className="region-item" key={region}>
                      <span className="name">{region}</span>
                      <div className="stats">
                        <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Rp {fmt(price)}</span>
                        <span className={parseFloat(diff) > 0 ? 'trend-up' : parseFloat(diff) < 0 ? 'trend-down' : ''}>
                          {parseFloat(diff) > 0 ? '+' : ''}{diff}%
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div style={{ marginTop: 16, padding: 14, background: 'rgba(99,102,241,0.08)', borderRadius: 8, border: '1px solid rgba(99,102,241,0.2)' }}>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>💡 RECOMMENDED PRICE</div>
                <div style={{ fontSize: 20, fontWeight: 800 }}>Rp {fmt(detail.recommendedPrice)}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Margin Benchmark: {detail.marginBenchmark}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Product Table */}
      <div className="card animate-in">
        <div className="card-header">
          <h3>💰 Price Tracking Table</h3>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{filtered.length} products</span>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Current Price</th>
                  <th>Prev Price</th>
                  <th>30d Trend</th>
                  <th>Volatility</th>
                  <th>Recommended</th>
                  <th>Margin</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id} style={{ cursor: 'pointer' }} onClick={() => setSelected(p.id)}>
                    <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{p.name}</td>
                    <td>Rp {fmt(p.currentPrice)}</td>
                    <td>Rp {fmt(p.previousPrice)}</td>
                    <td>
                      <span className={`badge ${p.trend === 'up' ? 'green' : 'red'}`}>
                        {p.trend === 'up' ? '↑' : '↓'} {Math.abs(p.trendPercent)}%
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${p.volatility === 'high' ? 'red' : p.volatility === 'medium' ? 'yellow' : 'blue'}`}>
                        {p.volatility}
                      </span>
                    </td>
                    <td style={{ fontWeight: 600 }}>Rp {fmt(p.recommendedPrice)}</td>
                    <td>{p.margin}%</td>
                    <td><button className="header-btn" style={{ fontSize: 11, padding: '4px 10px' }}>Detail →</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
