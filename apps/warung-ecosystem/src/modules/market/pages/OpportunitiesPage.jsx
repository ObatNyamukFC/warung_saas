import React from 'react';
import { opportunities } from '../data/marketData';

export default function OpportunitiesPage() {
  const sorted = [...opportunities].sort((a, b) => b.score - a.score);

  return (
    <div className="page">
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {[
          { label: 'Total Opportunities', value: opportunities.length, icon: '🎯' },
          { label: 'Hot Leads', value: opportunities.filter((o) => o.status === 'hot').length, icon: '🔥' },
          { label: 'Top Score', value: `${Math.max(...opportunities.map((o) => o.score))}/100`, icon: '⭐' },
          { label: 'Highest Revenue', value: '1B-3B/bln', icon: '💰' },
        ].map((s, i) => (
          <div className={`stat-card animate-in delay-${i + 1}`} key={i}>
            <div className="icon-bg" style={{ background: 'var(--bg-glass)' }}>{s.icon}</div>
            <div className="label">{s.label}</div>
            <div className="value" style={{ fontSize: 20 }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: 16 }}>
        {sorted.map((opp, i) => (
          <div className={`opp-card ${opp.status} animate-in delay-${Math.min(i + 1, 6)}`} key={opp.id}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', marginBottom: 16 }}>
              <div className="opp-score">{opp.score}</div>
              <div style={{ flex: 1 }}>
                <h4 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6, lineHeight: 1.3 }}>{opp.title}</h4>
                <div style={{ display: 'flex', gap: 6 }}>
                  <span className={`badge ${opp.status === 'hot' ? 'red' : opp.status === 'warm' ? 'yellow' : 'blue'}`}>{opp.status.toUpperCase()}</span>
                  <span className="badge purple">{opp.category}</span>
                </div>
              </div>
            </div>

            <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 14 }}>{opp.description}</p>

            <div style={{ padding: 12, background: 'rgba(245,158,11,0.06)', borderRadius: 8, border: '1px solid rgba(245,158,11,0.15)', marginBottom: 14 }}>
              <div style={{ fontSize: 11, color: 'var(--yellow)', fontWeight: 600, marginBottom: 4 }}>🔍 MARKET GAP</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{opp.marketGap}</div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 14 }}>
              <div className="macro-item" style={{ padding: 12 }}>
                <div className="name">Revenue Est.</div>
                <div className="val" style={{ fontSize: 12, fontWeight: 700 }}>{opp.revenueEstimate}</div>
              </div>
              <div className="macro-item" style={{ padding: 12 }}>
                <div className="name">Entry Barrier</div>
                <div className="val" style={{ fontSize: 12, fontWeight: 700 }}>{opp.entryBarrier}</div>
              </div>
              <div className="macro-item" style={{ padding: 12 }}>
                <div className="name">Feasibility</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center', marginTop: 4 }}>
                  <div className="progress-bar" style={{ width: 50 }}><div className="fill" style={{ width: `${opp.feasibility}%` }}></div></div>
                  <span style={{ fontSize: 12, fontWeight: 700 }}>{opp.feasibility}%</span>
                </div>
              </div>
            </div>

            <div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 6 }}>⚠️ RISKS</div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {opp.risk.map((r, ri) => <span className="trend-keyword" key={ri} style={{ borderColor: 'rgba(239,68,68,0.2)', color: 'var(--red)' }}>{r}</span>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
