import { useState } from 'react';
import Header from '../components/Header';
import { inventory, warehouses } from '../data/mockData';
import { getStatusLabel, getStatusColor } from '../utils/helpers';
import { AlertTriangle, Search } from 'lucide-react';

export default function Inventory() {
  const [whFilter, setWhFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = inventory.filter(inv => {
    if (whFilter !== 'all' && inv.warehouseId !== whFilter) return false;
    if (statusFilter !== 'all' && inv.status !== statusFilter) return false;
    if (search && !inv.productName.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const criticalCount = inventory.filter(i => i.status === 'critical').length;
  const lowCount = inventory.filter(i => i.status === 'low').length;

  return (
    <>
      <Header title="Inventory Tracking" breadcrumb="Monitor stok real-time di semua lokasi" />
      <div className="page-content fade-in">
        <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
          <div className="kpi-card blue">
            <div className="kpi-label">Total SKU Terpantau</div>
            <div className="kpi-value">{inventory.length}</div>
          </div>
          <div className="kpi-card red">
            <div className="kpi-top">
              <div>
                <div className="kpi-label">Stok Kritis</div>
                <div className="kpi-value">{criticalCount}</div>
              </div>
              <div className="kpi-icon red"><AlertTriangle size={20} /></div>
            </div>
          </div>
          <div className="kpi-card orange">
            <div className="kpi-label">Stok Rendah</div>
            <div className="kpi-value">{lowCount}</div>
          </div>
          <div className="kpi-card green">
            <div className="kpi-label">Stok Sehat</div>
            <div className="kpi-value">{inventory.filter(i => i.status === 'healthy').length}</div>
          </div>
        </div>

        <div className="toolbar">
          <div className="toolbar-left">
            <div style={{ position: 'relative' }}>
              <Search size={14} style={{ position: 'absolute', left: 10, top: 9, color: 'var(--text-muted)' }} />
              <input type="text" className="form-input" placeholder="Cari produk..." value={search}
                onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 32, width: 200, fontSize: 12 }} />
            </div>
            <select className="filter-select" value={whFilter} onChange={e => setWhFilter(e.target.value)}>
              <option value="all">Semua Gudang</option>
              {warehouses.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
            </select>
            <select className="filter-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
              <option value="all">Semua Status</option>
              <option value="critical">Kritis</option>
              <option value="low">Rendah</option>
              <option value="healthy">Sehat</option>
            </select>
          </div>
        </div>

        <div className="card">
          <div className="card-body" style={{ padding: 0 }}>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Produk</th><th>Kategori</th><th>Gudang</th><th>Stok</th>
                    <th>Velocity/hari</th><th>Hari Tersisa</th><th>Reorder Point</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(inv => (
                    <tr key={inv.id}>
                      <td style={{ fontWeight: 500 }}>{inv.productName}</td>
                      <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{inv.category}</td>
                      <td style={{ fontSize: 12 }}>{inv.warehouseName}</td>
                      <td>
                        <span style={{ fontWeight: 600, color: inv.status === 'critical' ? 'var(--accent-red)' : inv.status === 'low' ? 'var(--accent-orange)' : 'var(--text-primary)' }}>
                          {inv.qty}
                        </span>
                      </td>
                      <td>{inv.velocity} unit</td>
                      <td>
                        <span style={{ fontWeight: 600, color: inv.daysUntilEmpty <= 3 ? 'var(--accent-red)' : inv.daysUntilEmpty <= 7 ? 'var(--accent-orange)' : 'var(--accent-green)' }}>
                          {inv.daysUntilEmpty} hari
                        </span>
                      </td>
                      <td>{inv.reorderPoint}</td>
                      <td><span className={`status-badge ${getStatusColor(inv.status)}`}>{getStatusLabel(inv.status)}</span></td>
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
