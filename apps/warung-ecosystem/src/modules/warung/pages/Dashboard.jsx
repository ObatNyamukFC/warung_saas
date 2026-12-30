import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';

export default function Dashboard() {
  const navigate = useNavigate();

  const features = [
    {
      id: 'chat',
      icon: '💬',
      title: 'AI Chat',
      description: 'Chat dengan AI assistant untuk bantuan operasional',
      path: '/warung/chat',
      color: 'blue'
    },
    {
      id: 'recipe',
      icon: '💰',
      title: 'Kalkulasi HPP',
      description: 'Hitung HPP dan margin resep menu Anda',
      path: '/warung/recipe',
      color: 'green'
    },
    {
      id: 'business',
      icon: '📊',
      title: 'Konsultasi Bisnis',
      description: 'Dapatkan saran bisnis dari AI consultant',
      path: '/warung/business',
      color: 'purple'
    },
    {
      id: 'sop',
      icon: '📋',
      title: 'Generate SOP',
      description: 'Buat SOP kerja otomatis untuk karyawan',
      path: '/warung/sop',
      color: 'orange'
    },
    {
      id: 'receipt',
      icon: '📸',
      title: 'Scan Struk',
      description: 'Ekstrak data dari foto struk belanja',
      path: '/warung/receipt',
      color: 'cyan'
    },
    {
      id: 'strategy',
      icon: '🎯',
      title: 'Smart Strategy',
      description: 'Analisis masalah dengan 5 Whys + Poka-Yoke',
      path: '/warung/strategy',
      color: 'red'
    }
  ];

  const stats = [
    { label: 'Total Analisis', value: '0', icon: '📊', change: 'Mulai sekarang', up: true },
    { label: 'Resep Tersimpan', value: '0', icon: '💰', change: 'Belum ada data', up: true },
    { label: 'SOP Dibuat', value: '0', icon: '📋', change: 'Siap digunakan', up: true },
    { label: 'AI Sessions', value: '0', icon: '🤖', change: 'Chat aktif', up: true },
  ];

  return (
    <>
      <Header title="Warung OS Dashboard" subtitle="AI-Powered Management System" />
      <div className="page">
        {/* Stats Grid */}
        <div className="stats-grid">
          {stats.map((s, i) => (
            <div className={`stat-card animate-in delay-${i + 1}`} key={i}>
              <div className="icon-bg" style={{ background: 'var(--bg-glass)' }}>{s.icon}</div>
              <div className="label">{s.label}</div>
              <div className="value">{s.value}</div>
              <div className={`change ${s.up ? 'up' : 'down'}`}>
                {s.up ? '↑' : '⚠'} {s.change}
              </div>
            </div>
          ))}
        </div>

        {/* Welcome Card */}
        <div className="card animate-in" style={{ marginBottom: 24 }}>
          <div className="card-body">
            <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 12 }}>
              🏪 Selamat Datang di Warung OS
            </h2>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 20 }}>
              Platform AI-powered untuk manajemen warung modern. Analisis HPP, konsultasi bisnis, 
              generate SOP, dan banyak lagi - semua dalam satu tempat.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button className="header-btn primary" onClick={() => navigate('/warung/chat')}>
                🤖 Mulai Chat dengan AI
              </button>
              <button className="header-btn" onClick={() => navigate('/warung/recipe')}>
                💰 Hitung HPP Resep
              </button>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          {features.map((feature, i) => (
            <div
              key={feature.id}
              className={`card animate-in delay-${i + 1}`}
              onClick={() => navigate(feature.path)}
              style={{ cursor: 'pointer', transition: 'all 0.3s' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.borderColor = 'var(--border-hover)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'var(--border)';
              }}
            >
              <div className="card-body">
                <div style={{ fontSize: 40, marginBottom: 12 }}>{feature.icon}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{feature.title}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 16 }}>
                  {feature.description}
                </p>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent)' }}>
                  Mulai →
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info Card */}
        <div className="card animate-in" style={{ marginTop: 24 }}>
          <div className="card-header">
            <h3>💡 Tips Penggunaan</h3>
          </div>
          <div className="card-body">
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
                <strong>AI Chat:</strong> Tanyakan apapun tentang operasional warung Anda
              </li>
              <li style={{ padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
                <strong>Kalkulasi HPP:</strong> Input nama menu, harga jual, dan bahan untuk analisis margin
              </li>
              <li style={{ padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
                <strong>Scan Struk:</strong> Upload foto struk belanja untuk ekstraksi data otomatis
              </li>
              <li style={{ padding: '10px 0', fontSize: 13 }}>
                <strong>Smart Strategy:</strong> Gunakan metode 5 Whys untuk analisis akar masalah
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

// Made with Bob
