import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: '🏠', path: '/warung' },
  { id: 'chat', label: 'AI Chat', icon: '💬', path: '/warung/chat' },
  { id: 'recipe', label: 'Kalkulasi HPP', icon: '💰', path: '/warung/recipe' },
  { id: 'business', label: 'Konsultasi Bisnis', icon: '📊', path: '/warung/business' },
  { id: 'sop', label: 'Generate SOP', icon: '📋', path: '/warung/sop' },
  { id: 'receipt', label: 'Scan Struk', icon: '📸', path: '/warung/receipt' },
  { id: 'strategy', label: 'Smart Strategy', icon: '🎯', path: '/warung/strategy' },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="sidebar">
      <div className="sidebar-brand">
        <div className="logo">🏪</div>
        <div>
          <h1>Warung OS</h1>
          <span>AI-Powered Management</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section">
          <div className="nav-section-title">Menu Utama</div>
          {menuItems.map((item) => (
            <div
              key={item.id}
              className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
              onClick={() => navigate(item.path)}
            >
              <span className="icon">{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </nav>
    </div>
  );
}

// Made with Bob
