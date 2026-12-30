import { useState } from 'react';
import { Search, Bell, Settings } from 'lucide-react';
import { alerts } from '../data/mockData';

export default function Header({ title, breadcrumb }) {
  const unread = alerts.filter(a => !a.read).length;
  const [showAlerts, setShowAlerts] = useState(false);

  return (
    <header className="header">
      <div className="header-left">
        <div>
          <h2>{title}</h2>
          {breadcrumb && <div className="header-breadcrumb">{breadcrumb}</div>}
        </div>
      </div>
      <div className="header-right">
        <input type="text" className="header-search" placeholder="Cari order, warung, driver..." />
        <div style={{ position: 'relative' }}>
          <button className="header-btn" onClick={() => setShowAlerts(!showAlerts)}>
            <Bell size={16} />
            {unread > 0 && <span className="badge">{unread}</span>}
          </button>
          {showAlerts && (
            <div style={{
              position: 'absolute', right: 0, top: 44, width: 360,
              background: 'var(--bg-secondary)', border: '1px solid var(--border)',
              borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)',
              zIndex: 200, padding: '12px 16px', animation: 'slideUp 0.2s'
            }}>
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Notifikasi</div>
              {alerts.slice(0, 4).map(a => (
                <div key={a.id} className="alert-item">
                  <div className={`alert-dot ${a.severity}`} />
                  <div>
                    <div className="alert-msg">{a.message}</div>
                    <div className="alert-time">{a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <button className="header-btn"><Settings size={16} /></button>
      </div>
    </header>
  );
}
