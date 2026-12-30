import React, { useState } from 'react';
import Header from '../components/Header';

const BACKEND = 'http://localhost:3001';

export default function ReceiptPage() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!image) {
      setResult('// Error: Pilih foto struk terlebih dahulu');
      return;
    }

    setLoading(true);
    setResult('// Sedang mengekstrak data dari struk...');

    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64 = reader.result.split(',')[1];
        const mimeType = image.type;

        const res = await fetch(`${BACKEND}/api/warung/extract-receipt`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ imageBase64: base64, mimeType }),
        });

        const data = await res.json();
        
        if (data.success) {
          setResult(data.response);
        } else {
          setResult(`// Error: ${data.error || 'Terjadi kesalahan'}`);
        }
        setLoading(false);
      };
      reader.readAsDataURL(image);
    } catch (error) {
      setResult('// Error: Backend belum aktif');
      setLoading(false);
    }
  };

  return (
    <>
      <Header title="Scan Struk Belanja" subtitle="Ekstrak data dari foto struk otomatis" />
      <div className="page">
        <div className="grid-2">
          <div className="card animate-in">
            <div className="card-header"><h3>📸 Upload Foto Struk</h3></div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Pilih Foto Struk *</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="form-input"
                    required
                  />
                </div>

                {preview && (
                  <div style={{ marginBottom: 16 }}>
                    <img 
                      src={preview} 
                      alt="Preview" 
                      style={{ 
                        width: '100%', 
                        maxHeight: 300, 
                        objectFit: 'contain',
                        borderRadius: 8,
                        border: '1px solid var(--border)'
                      }} 
                    />
                  </div>
                )}

                <button type="submit" className="btn-primary" disabled={loading || !image}>
                  {loading ? '⏳ Mengekstrak...' : '📸 Ekstrak Data'}
                </button>
              </form>
            </div>
          </div>

          <div className="card animate-in delay-1">
            <div className="card-header"><h3>📄 Hasil Ekstraksi</h3></div>
            <div className="card-body">
              {result ? (
                <div className="terminal" style={{ minHeight: 400 }}>{result}</div>
              ) : (
                <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)', minHeight: 400, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>📸</div>
                  <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: 'var(--text-secondary)' }}>Belum Ada Data</h3>
                  <p style={{ fontSize: 13 }}>Upload foto struk untuk ekstraksi</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="card animate-in delay-2">
          <div className="card-header"><h3>💡 Tips Foto Struk</h3></div>
          <div className="card-body">
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
                ✅ Pastikan foto jelas dan tidak blur
              </li>
              <li style={{ padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
                ✅ Pencahayaan cukup, tidak terlalu gelap
              </li>
              <li style={{ padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
                ✅ Seluruh struk terlihat dalam frame
              </li>
              <li style={{ padding: '10px 0', fontSize: 13 }}>
                ✅ Format: JPG, PNG, atau HEIC
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

// Made with Bob
