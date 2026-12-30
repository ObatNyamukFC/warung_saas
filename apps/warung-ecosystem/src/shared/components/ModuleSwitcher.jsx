import React from 'react';
import { useNavigate } from 'react-router-dom';

const modules = [
  { id: 'home', label: '🏪', path: '/', title: 'Home' },
  { id: 'market', label: '📊', path: '/market', title: 'Market' },
  { id: 'logistik', label: '🚛', path: '/logistik', title: 'Logistik' },
];

export default function ModuleSwitcher({ activeModule }) {
  const navigate = useNavigate();

  return (
    <div className="module-switcher">
      {modules.map((m) => (
        <button
          key={m.id}
          className={`module-switch-btn ${activeModule === m.id ? 'active' : ''}`}
          onClick={() => navigate(m.path)}
          title={m.title}
        >
          <span className="module-switch-icon">{m.label}</span>
          <span className="module-switch-label">{m.title}</span>
        </button>
      ))}
    </div>
  );
}
