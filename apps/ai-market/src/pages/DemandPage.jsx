import React, { useState } from 'react';
import { Bar, Line } from 'react-chartjs-2';
import { demandByRegion, demandByCategory } from '../data/marketData';

const fmt = (n) => new Intl.NumberFormat('id-ID').format(n);
const chartOpts = {
  responsive: true, maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748b', font: { size: 11 } } },
    y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748b', font: { size: 11 } } },
  },
};

export default function DemandPage() {
  const [view, setView] = useState('region');

  const regionBarData = {
    labels: demandByRegion.map((r) => r.region),
    datasets: [{
      data: demandByRegion.map((r) => r.demand),
      backgroundColor: demandByRegion.map((_, i) => [`#6366f1`, '#8b5cf6', '#a855f7', '#10b981', '#06b6d4', '#3b82f6', '#f59e0b', '#ef4444'][i]),
      borderRadius: 6, borderSkipped: false,
    }],
  };

  const catColors = ['#6366f1', '#10b981', '#f59e0b', '#3b82f6', '#8b5cf6'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

  return (
    <div className="page">
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {[
          { label: 'Total Demand', value: `${fmt(358000)} units`, icon: '📦' },
          { label: 'Avg Growth', value: '+9.1% MoM', icon: '📈' },
          { label: 'Top Region', value: 'Jakarta', icon: '🏙️' },
          { label: 'Fastest Growth', value: 'Bali (+14.5%)', icon: '🚀' },
        ].map((s, i) => (
          <div className={`stat-card animate-in delay-${i + 1}`} key={i}>
            <div className="icon-bg" style={{ background: 'var(--bg-glass)' }}>{s.icon}</div>
            <div className="label">{s.label}</div>
            <div className="value" style={{ fontSize: 20 }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="tabs">
        <button className={`tab ${view === 'region' ? 'active' : ''}`} onClick={() => setView('region')}>By Region</button>
        <button className={`tab ${view === 'category' ? 'active' : ''}`} onClick={() => setView('category')}>By Category</button>
      </div>

      {view === 'region' ? (
        <>
          <div className="grid-23">
            <div className="card animate-in">
              <div className="card-header"><h3>📊 Demand Volume by Region</h3></div>
              <div className="card-body">
                <div className="chart-container tall"><Bar data={regionBarData} options={chartOpts} /></div>
              </div>
            </div>
            <div className="card animate-in">
              <div className="card-header"><h3>🏆 Region Ranking</h3></div>
              <div className="card-body" style={{ padding: 0 }}>
                {[...demandByRegion].sort((a, b) => b.growth - a.growth).map((r, i) => (
                  <div className="alert-item" key={r.region}>
                    <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--bg-glass)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: i < 3 ? '#f59e0b' : 'var(--text-muted)' }}>
                      {i + 1}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{r.region}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Pop: {r.population}M · Penetration: {r.penetration}%</div>
                    </div>
                    <span className="badge green">+{r.growth}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card animate-in">
            <div className="card-header"><h3>📍 Regional Detail</h3></div>
            <div className="card-body" style={{ padding: 0 }}>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Region</th><th>Demand (units)</th><th>Growth</th><th>Population (M)</th><th>Penetration</th><th>Potential</th></tr></thead>
                  <tbody>
                    {demandByRegion.map((r) => (
                      <tr key={r.region}>
                        <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{r.region}</td>
                        <td>{fmt(r.demand)}</td>
                        <td><span className="badge green">+{r.growth}%</span></td>
                        <td>{r.population}M</td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div className="progress-bar" style={{ width: 80 }}><div className="fill" style={{ width: `${r.penetration}%` }}></div></div>
                            <span>{r.penetration}%</span>
                          </div>
                        </td>
                        <td><span className={`badge ${r.penetration < 60 ? 'yellow' : 'blue'}`}>{r.penetration < 60 ? 'High' : 'Medium'}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="grid-2">
            {demandByCategory.map((cat, i) => (
              <div className="card animate-in" key={cat.category}>
                <div className="card-header">
                  <h3>{cat.category}</h3>
                  <span className="badge green">+{cat.growth}% YoY</span>
                </div>
                <div className="card-body">
                  <div style={{ display: 'flex', gap: 24, marginBottom: 16 }}>
                    <div><div className="label">Volume</div><div style={{ fontSize: 20, fontWeight: 700 }}>{fmt(cat.volume)}</div></div>
                    <div><div className="label">Share</div><div style={{ fontSize: 20, fontWeight: 700 }}>{cat.share}%</div></div>
                  </div>
                  <div className="chart-container" style={{ height: 160 }}>
                    <Line data={{
                      labels: months,
                      datasets: [{ data: cat.monthlyTrend, borderColor: catColors[i], backgroundColor: `${catColors[i]}18`, fill: true, tension: 0.4, borderWidth: 2, pointRadius: 3 }],
                    }} options={chartOpts} />
                  </div>
                  <div style={{ marginTop: 14 }}>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>Top Products</div>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {cat.topProducts.map((p) => <span className="trend-keyword" key={p}>{p}</span>)}
                    </div>
                  </div>
                  <div style={{ marginTop: 10, fontSize: 11, color: 'var(--text-muted)' }}>
                    📅 Peak: {cat.seasonality.peak.join(', ')} · Low: {cat.seasonality.low.join(', ')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
