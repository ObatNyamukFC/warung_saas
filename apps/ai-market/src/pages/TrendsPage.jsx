import React from 'react';
import { marketTrends } from '../data/marketData';

export default function TrendsPage() {
  return (
    <div className="page">
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {[
          { label: 'Active Trends', value: marketTrends.length, icon: '🔥' },
          { label: 'High Impact', value: marketTrends.filter((t) => t.impact === 'high').length, icon: '⚡' },
          { label: 'Avg Score', value: Math.round(marketTrends.reduce((a, b) => a + b.trendScore, 0) / marketTrends.length), icon: '📊' },
          { label: 'Hottest', value: 'Quick Commerce', icon: '🏆' },
        ].map((s, i) => (
          <div className={`stat-card animate-in delay-${i + 1}`} key={i}>
            <div className="icon-bg" style={{ background: 'var(--bg-glass)' }}>{s.icon}</div>
            <div className="label">{s.label}</div>
            <div className="value" style={{ fontSize: 20 }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: 16 }}>
        {marketTrends.map((t, i) => (
          <div className={`trend-card animate-in delay-${Math.min(i + 1, 6)}`} key={t.id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
              <div>
                <h4 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>{t.title}</h4>
                <div style={{ display: 'flex', gap: 6 }}>
                  <span className={`badge ${t.impact === 'high' ? 'red' : t.impact === 'medium' ? 'yellow' : 'blue'}`}>{t.impact} impact</span>
                  <span className="badge purple">{t.category}</span>
                  <span className="badge blue">{t.timeframe}</span>
                </div>
              </div>
            </div>

            <div className="trend-score-bar">
              <div className="bar">
                <div className="fill" style={{
                  width: `${t.trendScore}%`,
                  background: t.trendScore > 85 ? 'linear-gradient(90deg,#ef4444,#f59e0b)' : t.trendScore > 70 ? 'linear-gradient(90deg,#6366f1,#a855f7)' : 'linear-gradient(90deg,#3b82f6,#06b6d4)',
                }}></div>
              </div>
              <span className="score" style={{ color: t.trendScore > 85 ? '#f59e0b' : '#6366f1' }}>{t.trendScore}</span>
            </div>

            <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 14 }}>{t.description}</p>

            <div style={{ padding: 12, background: 'rgba(16,185,129,0.06)', borderRadius: 8, border: '1px solid rgba(16,185,129,0.15)', marginBottom: 12 }}>
              <div style={{ fontSize: 11, color: 'var(--green)', fontWeight: 600, marginBottom: 4 }}>💡 OPPORTUNITY</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{t.opportunity}</div>
            </div>

            <div className="trend-keywords">
              {t.keywords.map((k) => <span className="trend-keyword" key={k}>{k}</span>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
