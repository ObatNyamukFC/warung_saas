import React from 'react';
import { industryReports } from '../data/marketData';

export default function ReportsPage() {
  return (
    <div className="page">
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {[
          { label: 'Reports Available', value: industryReports.length, icon: '📋' },
          { label: 'Sectors Covered', value: '4', icon: '🏭' },
          { label: 'Latest Update', value: 'Jun 15, 2026', icon: '📅' },
          { label: 'Avg Read Time', value: '11 min', icon: '⏱️' },
        ].map((s, i) => (
          <div className={`stat-card animate-in delay-${i + 1}`} key={i}>
            <div className="icon-bg" style={{ background: 'var(--bg-glass)' }}>{s.icon}</div>
            <div className="label">{s.label}</div>
            <div className="value" style={{ fontSize: 20 }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: 16 }}>
        {industryReports.map((r, i) => (
          <div className={`report-card animate-in delay-${Math.min(i + 1, 6)}`} key={r.id}>
            <div className="report-meta">
              <span className="badge purple">{r.sector}</span>
              <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{r.date}</span>
              <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>⏱ {r.readTime}</span>
            </div>
            <h3>{r.title}</h3>

            <div style={{ display: 'flex', gap: 16, margin: '14px 0' }}>
              <div style={{ padding: '10px 16px', background: 'rgba(99,102,241,0.08)', borderRadius: 8, border: '1px solid rgba(99,102,241,0.2)' }}>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Market Size</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#a5b4fc' }}>{r.marketSize}</div>
              </div>
              <div style={{ padding: '10px 16px', background: 'rgba(16,185,129,0.08)', borderRadius: 8, border: '1px solid rgba(16,185,129,0.2)' }}>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Growth</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--green)' }}>{r.growth}</div>
              </div>
            </div>

            <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 8, color: 'var(--text-muted)' }}>Key Findings</div>
            <ul className="report-findings">
              {r.keyFindings.map((f, fi) => <li key={fi}>{f}</li>)}
            </ul>

            <div style={{ marginTop: 14 }}>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>Top Players</div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {r.topPlayers.map((p) => <span className="trend-keyword" key={p}>{p}</span>)}
              </div>
            </div>

            <div style={{ marginTop: 14, padding: 10, background: 'var(--bg-glass)', borderRadius: 6, fontSize: 12, color: 'var(--text-secondary)' }}>
              <strong>Outlook:</strong> {r.outlook}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
