import { useState } from 'react';
import Header from '../components/Header';
import { orders as initialOrders, warungs, products, warehouses, drivers } from '../data/mockData';
import { formatRupiah, getStatusLabel, getStatusColor, generateId } from '../utils/helpers';
import { Plus, Eye, Filter, Download } from 'lucide-react';
import useIndexedDB from '../../../shared/hooks/useIndexedDB';

export default function Orders() {
  const { data: ordersList, loading, upsert } = useIndexedDB('logistik_orders', initialOrders, '/api/logistik/orders');
  const [statusFilter, setStatusFilter] = useState('all');
  const [urgencyFilter, setUrgencyFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Form state
  const [warungId, setWarungId] = useState(warungs[0]?.id || '');
  const [warehouseId, setWarehouseId] = useState(warehouses[0]?.id || '');
  const [urgency, setUrgency] = useState('normal');
  const [productId, setProductId] = useState(products[0]?.id || '');
  const [qty, setQty] = useState(1);
  const [etaDate, setEtaDate] = useState('');

  const filtered = (ordersList || []).filter(o => {
    if (statusFilter !== 'all' && o.status !== statusFilter) return false;
    if (urgencyFilter !== 'all' && o.urgency !== urgencyFilter) return false;
    return true;
  });

  const handleCreateOrder = async (e) => {
    e.preventDefault();
    const w = warungs.find(item => item.id === warungId) || warungs[0];
    const wh = warehouses.find(item => item.id === warehouseId) || warehouses[0];
    const p = products.find(item => item.id === productId) || products[0];

    const subtotal = p.price * qty;
    const weight = p.weight * qty;

    const newOrder = {
      id: `ORD-${Date.now().toString().slice(-4)}`,
      warungName: w.name,
      warehouseName: wh.name,
      items: [{ productName: p.name, qty, weight, subtotal }],
      totalWeight: weight,
      totalValue: subtotal,
      costBreakdown: { fuel: 25000, toll: 10000, driverAllowance: 50000, total: 85000 },
      status: 'pending',
      urgency,
      eta: etaDate || 'Besok',
      distance: 12,
      driverName: drivers[0]?.name || 'Budi'
    };

    await upsert(newOrder);
    setShowCreateModal(false);
  };

  return (
    <>
      <Header title="Order Management" breadcrumb="Kelola dan pantau semua order pengiriman" />
      <div className="page-content fade-in">
        <div className="toolbar">
          <div className="toolbar-left">
            <select className="filter-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
              <option value="all">Semua Status</option>
              <option value="pending">Menunggu</option>
              <option value="processing">Diproses</option>
              <option value="in_transit">Dalam Kirim</option>
              <option value="delivered">Terkirim</option>
              <option value="cancelled">Dibatalkan</option>
            </select>
            <select className="filter-select" value={urgencyFilter} onChange={e => setUrgencyFilter(e.target.value)}>
              <option value="all">Semua Urgency</option>
              <option value="normal">Normal</option>
              <option value="urgent">Urgent</option>
              <option value="same_day">Same Day</option>
            </select>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{filtered.length} order</span>
          </div>
          <div className="toolbar-right">
            <button className="btn btn-secondary btn-sm"><Download size={14} /> Export</button>
            <button className="btn btn-primary btn-sm" onClick={() => setShowCreateModal(true)}>
              <Plus size={14} /> Order Baru
            </button>
          </div>
        </div>

        {loading ? (
          <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-muted)' }}>Memuat database...</div>
        ) : (
          <div className="card">
            <div className="card-body" style={{ padding: 0 }}>
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Order ID</th><th>Warung</th><th>Warehouse</th><th>Items</th>
                      <th>Berat</th><th>Nilai</th><th>Biaya Kirim</th>
                      <th>Status</th><th>Urgency</th><th>ETA</th><th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.slice(0, 25).map(o => (
                      <tr key={o.id}>
                        <td style={{ fontWeight: 600, color: 'var(--accent-blue)' }}>{o.id}</td>
                        <td>{o.warungName}</td>
                        <td style={{ fontSize: 12 }}>{o.warehouseName}</td>
                        <td>{o.items.length} item</td>
                        <td>{o.totalWeight} kg</td>
                        <td>{formatRupiah(o.totalValue)}</td>
                        <td>{formatRupiah(o.costBreakdown.total)}</td>
                        <td><span className={`status-badge ${getStatusColor(o.status)}`}>{getStatusLabel(o.status)}</span></td>
                        <td><span className={`status-badge ${o.urgency === 'same_day' ? 'status-cancelled' : o.urgency === 'urgent' ? 'status-pending' : 'status-active'}`}>{getStatusLabel(o.urgency)}</span></td>
                        <td style={{ fontSize: 12 }}>{o.eta}</td>
                        <td>
                          <button className="btn btn-secondary btn-sm btn-icon" onClick={() => setSelectedOrder(o)}>
                            <Eye size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {selectedOrder && (
          <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
            <div className="modal" onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <h3>Detail Order {selectedOrder.id}</h3>
                <button className="btn btn-secondary btn-sm" onClick={() => setSelectedOrder(null)}>✕</button>
              </div>
              <div className="modal-body">
                <div className="form-row" style={{ marginBottom: 16 }}>
                  <div><div className="form-label">Warung</div><div style={{ fontSize: 14, fontWeight: 500 }}>{selectedOrder.warungName}</div></div>
                  <div><div className="form-label">Status</div><span className={`status-badge ${getStatusColor(selectedOrder.status)}`}>{getStatusLabel(selectedOrder.status)}</span></div>
                </div>
                <div className="form-row" style={{ marginBottom: 16 }}>
                  <div><div className="form-label">Warehouse</div><div style={{ fontSize: 13 }}>{selectedOrder.warehouseName}</div></div>
                  <div><div className="form-label">Driver</div><div style={{ fontSize: 13 }}>{selectedOrder.driverName || '-'}</div></div>
                </div>

                <div className="form-label">Items</div>
                <table style={{ marginBottom: 16 }}>
                  <thead><tr><th>Produk</th><th>Qty</th><th>Berat</th><th>Subtotal</th></tr></thead>
                  <tbody>
                    {selectedOrder.items.map((item, i) => (
                      <tr key={i}>
                        <td>{item.productName}</td><td>{item.qty}</td>
                        <td>{item.weight.toFixed(1)} kg</td><td>{formatRupiah(item.subtotal)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="form-label">Breakdown Biaya</div>
                <div style={{ background: 'var(--bg-glass)', padding: 14, borderRadius: 'var(--radius-sm)', fontSize: 13 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span>BBM ({selectedOrder.distance} km)</span><span>{formatRupiah(selectedOrder.costBreakdown.fuel)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span>Tol</span><span>{formatRupiah(selectedOrder.costBreakdown.toll)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span>Tunjangan Driver</span><span>{formatRupiah(selectedOrder.costBreakdown.driverAllowance)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border)', paddingTop: 8, fontWeight: 700 }}>
                    <span>Total</span><span>{formatRupiah(selectedOrder.costBreakdown.total)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {showCreateModal && (
          <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
            <form className="modal" onClick={e => e.stopPropagation()} onSubmit={handleCreateOrder}>
              <div className="modal-header">
                <h3>Buat Order Baru</h3>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowCreateModal(false)}>✕</button>
              </div>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Warung Tujuan</label>
                  <select className="form-input" value={warungId} onChange={e => setWarungId(e.target.value)}>
                    {warungs.map(w => <option key={w.id} value={w.id}>{w.name} - {w.area}</option>)}
                  </select>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Warehouse Asal</label>
                    <select className="form-input" value={warehouseId} onChange={e => setWarehouseId(e.target.value)}>
                      {warehouses.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Urgency</label>
                    <select className="form-input" value={urgency} onChange={e => setUrgency(e.target.value)}>
                      <option value="normal">Normal</option>
                      <option value="urgent">Urgent</option>
                      <option value="same_day">Same Day</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Produk</label>
                  <select className="form-input" value={productId} onChange={e => setProductId(e.target.value)}>
                    {products.map(p => <option key={p.id} value={p.id}>{p.name} - {formatRupiah(p.price)}</option>)}
                  </select>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Qty</label>
                    <input type="number" className="form-input" value={qty} onChange={e => setQty(parseInt(e.target.value) || 1)} min={1} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Tanggal Kirim</label>
                    <input type="date" className="form-input" value={etaDate} onChange={e => setEtaDate(e.target.value)} />
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowCreateModal(false)}>Batal</button>
                <button type="submit" className="btn btn-primary">Buat Order</button>
              </div>
            </form>
          </div>
        )}
      </div>
    </>
  );
}
