import Header from '../components/Header';
import { vehicles, drivers } from '../data/mockData';
import { getStatusLabel, getStatusColor } from '../utils/helpers';
import { Truck, AlertTriangle, Wrench, Fuel } from 'lucide-react';

export default function Vehicles() {
  return (
    <>
      <Header title="Kendaraan" breadcrumb="Manajemen armada kendaraan" />
      <div className="page-content fade-in">
        <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
          <div className="kpi-card blue">
            <div className="kpi-top">
              <div><div className="kpi-label">Total Kendaraan</div><div className="kpi-value">{vehicles.length}</div></div>
              <div className="kpi-icon blue"><Truck size={20} /></div>
            </div>
          </div>
          <div className="kpi-card green">
            <div className="kpi-label">Aktif</div>
            <div className="kpi-value">{vehicles.filter(v => v.status === 'active').length}</div>
          </div>
          <div className="kpi-card orange">
            <div className="kpi-top">
              <div><div className="kpi-label">Maintenance</div><div className="kpi-value">{vehicles.filter(v => v.status === 'maintenance').length}</div></div>
              <div className="kpi-icon orange"><Wrench size={20} /></div>
            </div>
          </div>
          <div className="kpi-card red">
            <div className="kpi-top">
              <div><div className="kpi-label">Perlu Servis Segera</div><div className="kpi-value">{vehicles.filter(v => v.maintenanceDue - v.mileage < 3000).length}</div></div>
              <div className="kpi-icon red"><AlertTriangle size={20} /></div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><h3>🚛 Daftar Kendaraan</h3></div>
          <div className="card-body" style={{ padding: 0 }}>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>ID</th><th>Plat</th><th>Tipe</th><th>Kapasitas</th>
                    <th>BBM (km/L)</th><th>Mileage</th><th>Servis Berikut</th>
                    <th>Health</th><th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {vehicles.map(v => {
                    const remaining = v.maintenanceDue - v.mileage;
                    const healthPct = Math.max(0, Math.min(100, (remaining / 5000) * 100));
                    return (
                      <tr key={v.id}>
                        <td style={{ fontWeight: 600, color: 'var(--accent-blue)' }}>{v.id}</td>
                        <td>{v.plate}</td>
                        <td>{v.type}</td>
                        <td>{v.capacity} kg</td>
                        <td>{v.fuelEfficiency}</td>
                        <td>{v.mileage.toLocaleString()} km</td>
                        <td>{v.maintenanceDue.toLocaleString()} km</td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div className="progress-bar" style={{ width: 60 }}>
                              <div className={`progress-fill ${healthPct > 60 ? 'green' : healthPct > 30 ? 'orange' : 'red'}`}
                                style={{ width: `${healthPct}%` }} />
                            </div>
                            <span style={{ fontSize: 11, fontWeight: 600, color: remaining < 2000 ? 'var(--accent-red)' : 'var(--text-secondary)' }}>
                              {remaining.toLocaleString()} km
                            </span>
                          </div>
                        </td>
                        <td><span className={`status-badge ${getStatusColor(v.status)}`}>{getStatusLabel(v.status)}</span></td>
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
