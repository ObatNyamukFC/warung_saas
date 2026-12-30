import React, { useState } from 'react';
import { competitors } from '../data/marketData';

export default function CompetitorsPage() {
  const [selected, setSelected] = useState(null);
  const detail = selected !== null ? competitors.find((c) => c.id === selected) : null;

  return (
    <div className="page">
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {[
          { label: 'Competitors Tracked', value: competitors.length, icon: '🏢' },
          { label: 'High Threat', value: competitors.filter((c) => c.threat === 'high').length, icon: '⚠️' },
          { label: 'Market Leader', value: 'Shopee (35.1%)', icon: '👑' },
          { label: 'Fastest Growth', value: 'Mitra BL (+18.7%)', icon: '🚀' },
        ].map((s, i) => (
          <div className={`stat-card animate-in delay-${i + 1}`} key={i}>
            <div className="icon-bg" style={{ background: 'var(--bg-glass)' }}>{s.icon}</div>
            <div className="label">{s.label}</div>
            <div className="value" style={{ fontSize: 20 }}>{s.value}</div>
          </div>
        ))}
      </div>

      {detail && (
        <div className="detail-panel animate-in">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              <div style={{ width: 56, height: 56, borderRadius: 14, background: `${detail.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>{detail.logo}</div>
              <div>
                <h2>{detail.name}</h2>
                <span className="badge blue">{detail.sector}</span>
              </div>
            </div>
            <button className="header-btn" onClick={() => setSelected(null)}>✕ Close</button>
          </div>
          <div className="grid-3" style={{ marginTop: 20 }}>
            <div>
              <h4 style={{ fontSize: 13, fontWeight: 700, marginBottom: 12, color: 'var(--green)' }}>💪 Strengths</h4>
              {detail.strengths.map((s, i) => (
                <div key={i} style={{ fontSize: 12, padding: '6px 0', borderBottom: '1px solid rgba(255,255,255,0.04)', color: 'var(--text-secondary)' }}>✓ {s}</div>
              ))}
            </div>
            <div>
              <h4 style={{ fontSize: 13, fontWeight: 700, marginBottom: 12, color: 'var(--red)' }}>⚡ Weaknesses</h4>
              {detail.weaknesses.map((w, i) => (
                <div key={i} style={{ fontSize: 12, padding: '6px 0', borderBottom: '1px solid rgba(255,255,255,0.04)', color: 'var(--text-secondary)' }}>• {w}</div>
              ))}
            </div>
            <div>
              <h4 style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>📰 Recent News</h4>
              {detail.recentNews.map((n, i) => (
                <div key={i} style={{ fontSize: 12, padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <div style={{ color: 'var(--text-primary)', marginBottom: 4 }}>{n.title}</div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>{n.date}</span>
                    <span className={`badge ${n.impact === 'positive' ? 'green' : n.impact === 'negative' ? 'red' : 'yellow'}`}>{n.impact}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 12, marginTop: 20 }}>
            {[
              { l: 'Market Share', v: `${detail.marketShare}%` },
              { l: 'Revenue', v: `Rp ${detail.revenue}` },
              { l: 'Growth', v: `+${detail.growth}%` },
              { l: 'Sentiment', v: `${detail.sentiment}/100` },
              { l: 'Threat Level', v: detail.threat.toUpperCase() },
            ].map((m, i) => (
              <div className="macro-item" key={i}>
                <div className="name">{m.l}</div>
                <div className="val" style={{ fontSize: 16 }}>{m.v}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16 }}>
        {competitors.map((c, i) => (
          <div className={`competitor-card animate-in delay-${i + 1}`} key={c.id} onClick={() => setSelected(c.id)}>
            <div className="competitor-header">
              <div className="competitor-logo" style={{ background: `${c.color}20` }}>{c.logo}</div>
              <div>
                <div className="competitor-name">{c.name}</div>
                <div className="competitor-sector">{c.sector}</div>
              </div>
              <span className={`badge ${c.threat === 'high' ? 'red' : c.threat === 'medium' ? 'yellow' : 'green'}`} style={{ marginLeft: 'auto' }}>
                {c.threat} threat
              </span>
            </div>
            <div className="competitor-stats">
              <div className="competitor-stat"><div className="label">Market Share</div><div className="val">{c.marketShare}%</div></div>
              <div className="competitor-stat"><div className="label">Growth</div><div className="val trend-up">+{c.growth}%</div></div>
              <div className="competitor-stat"><div className="label">Revenue</div><div className="val">Rp {c.revenue}</div></div>
              <div className="competitor-stat"><div className="label">Sentiment</div><div className="val">{c.sentiment}/100</div></div>
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <span className={`badge ${c.pricePosition === 'aggressive' ? 'red' : c.pricePosition === 'competitive' ? 'yellow' : 'green'}`}>
                {c.pricePosition} pricing
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
