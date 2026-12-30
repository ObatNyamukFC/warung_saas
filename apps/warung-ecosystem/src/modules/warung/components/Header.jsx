import React from 'react';

export default function Header({ title, subtitle }) {
  return (
    <div className="header">
      <div className="header-left">
        <div>
          <h2>{title}</h2>
          {subtitle && <div className="subtitle">{subtitle}</div>}
        </div>
      </div>
      <div className="header-right">
        <button className="header-btn">
          <span>🤖</span>
          AI Assistant
        </button>
      </div>
    </div>
  );
}

// Made with Bob
