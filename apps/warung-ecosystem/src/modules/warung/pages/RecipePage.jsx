import React, { useState } from 'react';
import Header from '../components/Header';

const BACKEND = 'http://localhost:3001';

export default function RecipePage() {
  const [formData, setFormData] = useState({
    productName: '',
    sellPrice: '',
    targetPorsi: '50',
    rawReceipt: ''
  });
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.productName || !formData.sellPrice) {
      setResult('// Error: Nama menu dan harga jual wajib diisi');
      return;
    }

    setLoading(true);
    setResult('// Sedang menganalisis HPP & margin resep Anda...');

    try {
      const res = await fetch(`${BACKEND}/api/warung/recipe-costing`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      
      if (data.success) {
        setResult(data.response);
      } else {
        setResult(`// Error: ${data.error || 'Terjadi kesalahan'}`);
      }
    } catch (error) {
      setResult('// Error: Backend belum aktif. Jalankan: cd backend && npm start');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
      <Header title="Kalkulasi HPP & Margin" subtitle="Analisis biaya produksi dan margin keuntungan" />
      <div className="page">
        <div className="grid-2">
          {/* Form Input */}
          <div className="card animate-in">
            <div className="card-header">
              <h3>📝 Input Data Resep</h3>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Nama Menu *</label>
                  <input
                    type="text"
                    name="productName"
                    value={formData.productName}
                    onChange={handleChange}
                    placeholder="Contoh: Nasi Goreng Spesial"
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Harga Jual per Porsi (Rp) *</label>
                  <input
                    type="number"
                    name="sellPrice"
                    value={formData.sellPrice}
                    onChange={handleChange}
                    placeholder="Contoh: 25000"
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Target Produksi (Porsi)</label>
                  <input
                    type="number"
                    name="targetPorsi"
                    value={formData.targetPorsi}
                    onChange={handleChange}
                    placeholder="Contoh: 50"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Rincian Belanja Bahan (Opsional)</label>
                  <textarea
                    name="rawReceipt"
                    value={formData.rawReceipt}
                    onChange={handleChange}
                    placeholder="Contoh:&#10;Beras 5kg - Rp 65.000&#10;Ayam 2kg - Rp 70.000&#10;Bumbu - Rp 25.000"
                    className="form-input"
                    rows="6"
                    style={{ resize: 'vertical' }}
                  />
                  <small style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4, display: 'block' }}>
                    Jika kosong, AI akan menggunakan asumsi bahan standar
                  </small>
                </div>

                <button
                  type="submit"
                  className="btn-primary"
                  disabled={loading}
                  style={{ opacity: loading ? 0.6 : 1 }}
                >
                  {loading ? '⏳ Menganalisis...' : '💰 Hitung HPP & Margin'}
                </button>
              </form>
            </div>
          </div>

          {/* Result Display */}
          <div className="card animate-in delay-1">
            <div className="card-header">
              <h3>📊 Hasil Analisis</h3>
            </div>
            <div className="card-body">
              {result ? (
                <div className="terminal" style={{ minHeight: 400 }}>
                  {result}
                </div>
              ) : (
                <div style={{ 
                  textAlign: 'center', 
                  padding: '60px 20px', 
                  color: 'var(--text-muted)',
                  minHeight: 400,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>💰</div>
                  <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: 'var(--text-secondary)' }}>
                    Belum Ada Hasil
                  </h3>
                  <p style={{ fontSize: 13 }}>
                    Isi form di sebelah kiri dan klik "Hitung HPP & Margin"
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Info Card */}
        <div className="card animate-in delay-2">
          <div className="card-header">
            <h3>💡 Tips Penggunaan</h3>
          </div>
          <div className="card-body">
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
                <strong>HPP (Harga Pokok Penjualan):</strong> Total biaya bahan baku per porsi
              </li>
              <li style={{ padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
                <strong>Margin Kotor:</strong> Selisih antara harga jual dan HPP
              </li>
              <li style={{ padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
                <strong>Target Margin Ideal:</strong> 60-70% untuk warung makan
              </li>
              <li style={{ padding: '10px 0', fontSize: 13 }}>
                <strong>Rincian Belanja:</strong> Semakin detail, semakin akurat analisis AI
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

// Made with Bob
