import Header from '../components/Header';
import { demandForecast } from '../data/mockData';
import {
  AreaChart, Area, LineChart, Line,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from 'recharts';
import { TrendingUp, Brain, Target, BarChart3 } from 'lucide-react';

const tooltipStyle = {
  contentStyle: { background: '#111827', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 8, fontSize: 12 }
};

const productForecast = [
  { product: 'Minyak Goreng 1L', current: 320, nextWeek: 355, trend: 'up', confidence: 88 },
  { product: 'Beras Premium 5kg', current: 180, nextWeek: 210, trend: 'up', confidence: 85 },
  { product: 'Mie Instan Box', current: 420, nextWeek: 400, trend: 'down', confidence: 91 },
  { product: 'Gula Pasir 1kg', current: 250, nextWeek: 275, trend: 'up', confidence: 82 },
  { product: 'Susu UHT 1L', current: 150, nextWeek: 165, trend: 'up', confidence: 79 },
  { product: 'Air Mineral Box', current: 380, nextWeek: 350, trend: 'down', confidence: 86 },
];

export default function Forecast() {
  return (
    <>
      <Header title="Demand Forecast" breadcrumb="Prediksi permintaan dengan AI (Level 2)" />
      <div className="page-content fade-in">
        <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
          <div className="kpi-card purple">
            <div className="kpi-top">
              <div><div className="kpi-label">Prediksi Minggu Depan</div><div className="kpi-value">355</div></div>
              <div className="kpi-icon purple"><Brain size={20} /></div>
            </div>
            <div className="kpi-change up"><TrendingUp size={12} /> +7.5% vs minggu ini</div>
          </div>
          <div className="kpi-card blue">
            <div className="kpi-top">
              <div><div className="kpi-label">Akurasi Model</div><div className="kpi-value">89.2%</div></div>
              <div className="kpi-icon blue"><Target size={20} /></div>
            </div>
          </div>
          <div className="kpi-card green">
            <div className="kpi-label">Data Points</div>
            <div className="kpi-value">1,247</div>
          </div>
          <div className="kpi-card orange">
            <div className="kpi-top">
              <div><div className="kpi-label">Confidence Level</div><div className="kpi-value">85%</div></div>
              <div className="kpi-icon orange"><BarChart3 size={20} /></div>
            </div>
          </div>
        </div>

        <div className="card" style={{ marginBottom: 24 }}>
          <div className="card-header"><h3>📈 Forecast vs Aktual (Mingguan)</h3></div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={demandForecast}>
                <defs>
                  <linearGradient id="gradPurple" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradGreen" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="week" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip {...tooltipStyle} />
                <Area type="monotone" dataKey="actual" name="Aktual" stroke="#10b981" fill="url(#gradGreen)" strokeWidth={2} connectNulls={false} />
                <Area type="monotone" dataKey="predicted" name="Prediksi" stroke="#8b5cf6" fill="url(#gradPurple)" strokeWidth={2} strokeDasharray="6 3" />
              </AreaChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', gap: 20, justifyContent: 'center', marginTop: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
                <div style={{ width: 12, height: 3, background: '#10b981', borderRadius: 2 }} /> Aktual
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
                <div style={{ width: 12, height: 3, background: '#8b5cf6', borderRadius: 2, borderTop: '1px dashed #8b5cf6' }} /> Prediksi AI
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><h3>📦 Prediksi per Produk (Minggu Depan)</h3></div>
          <div className="card-body" style={{ padding: 0 }}>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Produk</th><th>Demand Saat Ini</th><th>Prediksi</th>
                    <th>Tren</th><th>Confidence</th><th>Rekomendasi</th>
                  </tr>
                </thead>
                <tbody>
                  {productForecast.map(p => (
                    <tr key={p.product}>
                      <td style={{ fontWeight: 500 }}>{p.product}</td>
                      <td>{p.current} unit</td>
                      <td style={{ fontWeight: 600 }}>{p.nextWeek} unit</td>
                      <td>
                        <span style={{ color: p.trend === 'up' ? 'var(--accent-green)' : 'var(--accent-red)', fontWeight: 600, fontSize: 12 }}>
                          {p.trend === 'up' ? '↑' : '↓'} {((Math.abs(p.nextWeek - p.current) / p.current) * 100).toFixed(1)}%
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <div className="progress-bar" style={{ width: 50 }}>
                            <div className={`progress-fill ${p.confidence > 85 ? 'green' : 'orange'}`} style={{ width: `${p.confidence}%` }} />
                          </div>
                          <span style={{ fontSize: 11 }}>{p.confidence}%</span>
                        </div>
                      </td>
                      <td style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                        {p.trend === 'up' ? '⬆ Tambah stok gudang' : '⬇ Kurangi reorder qty'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
