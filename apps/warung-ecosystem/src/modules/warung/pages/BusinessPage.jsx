import React, { useState } from 'react';
import Header from '../components/Header';

const BACKEND = 'http://localhost:3001';

export default function BusinessPage() {
  const [dailyStory, setDailyStory] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!dailyStory.trim()) {
      setResult('// Error: Ceritakan kondisi operasional Anda');
      return;
    }

    setLoading(true);
    setResult('// Sedang menganalisis kondisi operasional...');

    try {
      const res = await fetch(`${BACKEND}/api/warung/business-advice`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dailyStory }),
      });

      const data = await res.json();
      
      if (data.success) {
        setResult(data.response);
      } else {
        setResult(`// Error: ${data.error || 'Terjadi kesalahan'}`);
      }
    } catch (error) {
      setResult('// Error: Backend belum aktif');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header title="Konsultasi Bisnis" subtitle="Dapatkan saran operasional dari AI consultant" />
      <div className="page">
        <div className="grid-2">
          <div className="card animate-in">
            <div className="card-header"><h3>📝 Ceritakan Kondisi Anda</h3></div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Kondisi Operasional Harian *</label>
                  <textarea
                    value={dailyStory}
                    onChange={(e) => setDailyStory(e.target.value)}
                    placeholder="Contoh: Hari ini omzet turun 30%, banyak pelanggan komplain makanan lama keluar, karyawan dapur sering salah order..."
                    className="form-input"
                    rows="10"
                    required
                  />
                </div>
                <button type="submit" className="btn-primary" disabled={loading}>
                  {loading ? '⏳ Menganalisis...' : '📊 Dapatkan Saran'}
                </button>
              </form>
            </div>
          </div>

          <div className="card animate-in delay-1">
            <div className="card-header"><h3>💡 Saran Bisnis</h3></div>
            <div className="card-body">
              {result ? (
                <div className="terminal" style={{ minHeight: 400 }}>{result}</div>
              ) : (
                <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)', minHeight: 400, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>📊</div>
                  <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: 'var(--text-secondary)' }}>Belum Ada Analisis</h3>
                  <p style={{ fontSize: 13 }}>Ceritakan kondisi operasional Anda</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// Made with Bob
