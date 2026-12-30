import React, { useState } from 'react';
import Header from '../components/Header';

const BACKEND = 'http://localhost:3001';

export default function StrategyPage() {
  const [userInput, setUserInput] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!userInput.trim()) {
      setResult('// Error: Masalah operasional wajib diisi');
      return;
    }

    setLoading(true);
    setResult('// Menganalisis dengan 5 Whys + merancang sistem Poka-Yoke...');

    try {
      const userMetadata = {
        owner_name: 'Pemilik Warung',
        business_name: 'Warung Kuliner',
        geographical_context: 'Indonesia',
        business_type: 'Warung Makan',
        ai_tone_preference: 'praktis dan langsung'
      };

      const res = await fetch(`${BACKEND}/api/warung/smart-strategy`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userInput, userMetadata }),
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
      <Header title="Smart Strategy" subtitle="Analisis masalah dengan 5 Whys + Poka-Yoke" />
      <div className="page">
        <div className="grid-2">
          <div className="card animate-in">
            <div className="card-header"><h3>🎯 Masalah Operasional</h3></div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Deskripsi Masalah *</label>
                  <textarea
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    placeholder="Contoh: Sering salah order, makanan keluar lama, pelanggan komplain, karyawan lupa prosedur..."
                    className="form-input"
                    rows="10"
                    required
                  />
                </div>
                <button type="submit" className="btn-primary" disabled={loading}>
                  {loading ? '⏳ Menganalisis...' : '🎯 Analisis Strategi'}
                </button>
              </form>
            </div>
          </div>

          <div className="card animate-in delay-1">
            <div className="card-header"><h3>💡 Analisis & Solusi</h3></div>
            <div className="card-body">
              {result ? (
                <div className="terminal" style={{ minHeight: 400 }}>{result}</div>
              ) : (
                <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)', minHeight: 400, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>🎯</div>
                  <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: 'var(--text-secondary)' }}>Belum Ada Analisis</h3>
                  <p style={{ fontSize: 13 }}>Deskripsikan masalah operasional Anda</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="card animate-in delay-2">
          <div className="card-header"><h3>📚 Tentang Metode Ini</h3></div>
          <div className="card-body">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              <div>
                <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>🔍 5 Whys Analysis</h4>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  Metode untuk menemukan akar masalah dengan bertanya "Mengapa?" 5 kali berturut-turut. 
                  Membantu mengidentifikasi penyebab sebenarnya, bukan hanya gejala.
                </p>
              </div>
              <div>
                <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>🛡️ Poka-Yoke System</h4>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  Sistem pencegahan kesalahan (mistake-proofing) yang membuat kesalahan tidak mungkin terjadi 
                  atau mudah terdeteksi sebelum menjadi masalah besar.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// Made with Bob
