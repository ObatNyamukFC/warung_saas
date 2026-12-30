import Header from '../components/Header';
import { kpiData, orders, suppliers } from '../data/mockData';
import { formatRupiah, formatPercent } from '../utils/helpers';
import { Star, Clock, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function Reports() {
  const deliveredOrders = orders.filter(o => o.status === 'delivered');
  const totalRevenue = deliveredOrders.reduce((s, o) => s + o.totalValue, 0);
  const totalShippingCost = deliveredOrders.reduce((s, o) => s + o.costBreakdown.total, 0);

  return (
    <>
      <Header title="Laporan" breadcrumb="Ringkasan performa dan supplier" />
      <div className="page-content fade-in">

        {/* Performance Summary */}
        <div className="card" style={{ marginBottom: 24 }}>
          <div className="card-header"><h3>📊 Ringkasan Performa</h3></div>
          <div className="card-body">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
              <div style={{ padding: 16, background: 'var(--bg-glass)', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>Delivery Performance</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
                  <span>On-Time Rate</span><b style={{ color: 'var(--accent-green)' }}>{formatPercent(kpiData.onTimeRate)}</b>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
                  <span>Avg Delivery Time</span><b>{kpiData.avgDeliveryTime} min</b>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <span>Driver Utilization</span><b>{kpiData.driverUtilization}%</b>
                </div>
              </div>
              <div style={{ padding: 16, background: 'var(--bg-glass)', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>Financial</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
                  <span>Total Nilai Order</span><b>{formatRupiah(totalRevenue)}</b>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
                  <span>Total Biaya Kirim</span><b style={{ color: 'var(--accent-orange)' }}>{formatRupiah(totalShippingCost)}</b>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <span>Cost Ratio</span><b>{((totalShippingCost / totalRevenue) * 100).toFixed(1)}%</b>
                </div>
              </div>
              <div style={{ padding: 16, background: 'var(--bg-glass)', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>Inventory</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
                  <span>Stockout Rate</span><b style={{ color: 'var(--accent-red)' }}>{formatPercent(kpiData.stockoutRate)}</b>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
                  <span>Route Efficiency</span><b>{kpiData.routeEfficiency}%</b>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <span>Active Vehicles</span><b>{kpiData.activeVehicles}/{kpiData.totalVehicles}</b>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Supplier Performance */}
        <div className="card">
          <div className="card-header"><h3>🏭 Performa Supplier</h3></div>
          <div className="card-body" style={{ padding: 0 }}>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Supplier</th><th>Alamat</th><th>Lead Time</th>
                    <th>On-Time Rate</th><th>Rating</th><th>Rekomendasi</th>
                  </tr>
                </thead>
                <tbody>
                  {suppliers.map(s => (
                    <tr key={s.id}>
                      <td style={{ fontWeight: 500 }}>{s.name}</td>
                      <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{s.address}</td>
                      <td>{s.leadTime} hari</td>
                      <td>
                        <span style={{ fontWeight: 600, color: s.onTimeRate >= 90 ? 'var(--accent-green)' : 'var(--accent-orange)' }}>
                          {s.onTimeRate}%
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                          <Star size={13} fill="#f59e0b" color="#f59e0b" />
                          <span style={{ fontWeight: 600 }}>{s.rating}</span>
                        </div>
                      </td>
                      <td>
                        {s.rating >= 9 ? (
                          <span style={{ color: 'var(--accent-green)', fontSize: 12, display: 'flex', alignItems: 'center', gap: 4 }}>
                            <CheckCircle2 size={13} /> Prioritaskan
                          </span>
                        ) : s.rating >= 8 ? (
                          <span style={{ color: 'var(--accent-blue)', fontSize: 12, display: 'flex', alignItems: 'center', gap: 4 }}>
                            <Clock size={13} /> Pertahankan
                          </span>
                        ) : (
                          <span style={{ color: 'var(--accent-orange)', fontSize: 12, display: 'flex', alignItems: 'center', gap: 4 }}>
                            <AlertTriangle size={13} /> Evaluasi
                          </span>
                        )}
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
