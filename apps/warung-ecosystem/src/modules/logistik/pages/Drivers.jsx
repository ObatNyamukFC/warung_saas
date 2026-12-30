import Header from '../components/Header';
import { drivers, vehicles } from '../data/mockData';
import { getStatusLabel, getStatusColor } from '../utils/helpers';
import { Users, Star, CheckCircle2 } from 'lucide-react';

export default function Drivers() {
  return (
    <>
      <Header title="Driver" breadcrumb="Manajemen dan monitoring driver" />
      <div className="page-content fade-in">
        <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
          <div className="kpi-card blue">
            <div className="kpi-top">
              <div><div className="kpi-label">Total Driver</div><div className="kpi-value">{drivers.length}</div></div>
              <div className="kpi-icon blue"><Users size={20} /></div>
            </div>
          </div>
          <div className="kpi-card green">
            <div className="kpi-label">Bertugas</div>
            <div className="kpi-value">{drivers.filter(d => d.status === 'on_duty').length}</div>
          </div>
          <div className="kpi-card purple">
            <div className="kpi-top">
              <div><div className="kpi-label">Rata-rata Rating</div><div className="kpi-value">{(drivers.reduce((s, d) => s + d.rating, 0) / drivers.length).toFixed(1)}</div></div>
              <div className="kpi-icon purple"><Star size={20} /></div>
            </div>
          </div>
          <div className="kpi-card cyan">
            <div className="kpi-top">
              <div><div className="kpi-label">Total Selesai</div><div className="kpi-value">{drivers.reduce((s, d) => s + d.deliveriesCompleted, 0)}</div></div>
              <div className="kpi-icon cyan"><CheckCircle2 size={20} /></div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><h3>👤 Daftar Driver</h3></div>
          <div className="card-body" style={{ padding: 0 }}>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>ID</th><th>Nama</th><th>Telepon</th><th>Kendaraan</th>
                    <th>Rating</th><th>Deliveries</th><th>Active Orders</th><th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {drivers.map(d => {
                    const vehicle = vehicles.find(v => v.id === d.vehicleId);
                    return (
                      <tr key={d.id}>
                        <td style={{ fontWeight: 600, color: 'var(--accent-blue)' }}>{d.id}</td>
                        <td style={{ fontWeight: 500 }}>{d.name}</td>
                        <td style={{ fontSize: 12 }}>{d.phone}</td>
                        <td style={{ fontSize: 12 }}>{vehicle ? `${vehicle.plate} (${vehicle.type})` : '-'}</td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                            <Star size={13} fill="#f59e0b" color="#f59e0b" />
                            <span style={{ fontWeight: 600 }}>{d.rating}</span>
                          </div>
                        </td>
                        <td>{d.deliveriesCompleted}</td>
                        <td>{d.activeOrders}</td>
                        <td><span className={`status-badge ${getStatusColor(d.status)}`}>{getStatusLabel(d.status)}</span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
