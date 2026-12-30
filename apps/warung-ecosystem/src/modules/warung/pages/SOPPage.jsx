import React, { useState } from 'react';
import Header from '../components/Header';

const BACKEND = 'http://localhost:3001';

export default function SOPPage() {
  const [sopDesc, setSopDesc] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!sopDesc.trim()) {
      setResult('// Error: Deskripsi SOP wajib diisi');
      return;
    }

    setLoading(true);
    setResult('// Sedang menyusun SOP kerja...');

    try {
      const res = await fetch(`${BACKEND}/api/warung/generate-sop`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sopDesc }),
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
      <Header title="Generate SOP" subtitle="Buat SOP kerja otomatis untuk karyawan" />
      <div className="page">
        <div className="grid-2">
          <div className="card animate-in">
            <div className="card-header"><h3>📋 Deskripsi SOP</h3></div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Deskripsi Pekerjaan *</label>
                  <textarea
                    value={sopDesc}
                    onChange={(e) => setSopDesc(e.target.value)}
                    placeholder="Contoh: SOP untuk kasir warung makan, mulai dari buka kasir, terima pesanan, input ke sistem, terima pembayaran, sampai tutup kasir"
                    className="form-input"
                    rows="10"
                    required
                  />
                </div>
                <button type="submit" className="btn-primary" disabled={loading}>
                  {loading ? '⏳ Membuat SOP...' : '📋 Generate SOP'}
                </button>
              </form>
            </div>
          </div>

          <div className="card animate-in delay-1">
            <div className="card-header"><h3>📄 SOP Hasil</h3></div>
            <div className="card-body">
              {result ? (
                <div className="terminal" style={{ minHeight: 400 }}>{result}</div>
              ) : (
                <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)', minHeight: 400, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>📋</div>
                  <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: 'var(--text-secondary)' }}>Belum Ada SOP</h3>
                  <p style={{ fontSize: 13 }}>Deskripsikan pekerjaan yang perlu SOP</p>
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
