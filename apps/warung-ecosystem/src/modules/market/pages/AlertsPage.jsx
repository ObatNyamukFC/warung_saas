import React, { useState } from 'react';
import { alerts } from '../data/marketData';

const alertIcons = { price: '💰', competitor: '🏢', trend: '🔥', opportunity: '🎯', macro: '📊' };

export default function AlertsPage() {
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'all' ? alerts : alerts.filter((a) => a.type === filter);

  return (
    <div className="page">
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {[
          { label: 'Total Alerts', value: alerts.length, icon: '🔔' },
          { label: 'Unread', value: alerts.filter((a) => !a.read).length, icon: '📩' },
          { label: 'High Priority', value: alerts.filter((a) => a.severity === 'high').length, icon: '🔴' },
          { label: 'Categories', value: '5', icon: '📂' },
        ].map((s, i) => (
          <div className={`stat-card animate-in delay-${i + 1}`} key={i}>
            <div className="icon-bg" style={{ background: 'var(--bg-glass)' }}>{s.icon}</div>
            <div className="label">{s.label}</div>
            <div className="value" style={{ fontSize: 22 }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="filter-pills">
        {['all', 'price', 'competitor', 'trend', 'opportunity', 'macro'].map((f) => (
          <button key={f} className={`filter-pill ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
            {f === 'all' ? '📋 All' : `${alertIcons[f]} ${f.charAt(0).toUpperCase() + f.slice(1)}`}
          </button>
        ))}
      </div>

      <div className="card animate-in">
        <div className="card-body" style={{ padding: 0 }}>
          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="icon">📭</div>
              <h3>No alerts</h3>
              <p>No alerts match this filter.</p>
            </div>
          ) : (
            filtered.map((a) => (
              <div className={`alert-item ${!a.read ? 'unread' : ''}`} key={a.id}>
                <div className={`alert-icon ${a.type}`}>{alertIcons[a.type]}</div>
                <div style={{ flex: 1 }}>
                  <div className="alert-title">{a.title}</div>
                  <div className="alert-time">{a.time}</div>
                </div>
                <span className={`badge ${a.severity === 'high' ? 'red' : a.severity === 'medium' ? 'yellow' : 'blue'}`}>
                  {a.severity}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
