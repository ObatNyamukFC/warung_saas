import Header from '../components/Header';
import {
  Package, Truck, Clock, TrendingUp, TrendingDown,
  DollarSign, Target, AlertTriangle, CheckCircle2
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from 'recharts';
import { kpiData, orders, costTrends, alerts, routePerformance } from '../data/mockData';
import { formatRupiah, formatPercent, getStatusLabel, getStatusColor } from '../utils/helpers';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#06b6d4'];

const ordersByStatus = [
  { name: 'Terkirim', value: orders.filter(o => o.status === 'delivered').length },
  { name: 'Dalam Kirim', value: orders.filter(o => o.status === 'in_transit').length },
  { name: 'Diproses', value: orders.filter(o => o.status === 'processing').length },
  { name: 'Menunggu', value: orders.filter(o => o.status === 'pending').length },
  { name: 'Batal', value: orders.filter(o => o.status === 'cancelled').length },
];

const dailyOrders = [
  { day: 'Sen', orders: 38, revenue: 28500000 },
  { day: 'Sel', orders: 42, revenue: 31200000 },
  { day: 'Rab', orders: 35, revenue: 26800000 },
  { day: 'Kam', orders: 48, revenue: 35100000 },
  { day: 'Jum', orders: 52, revenue: 38900000 },
  { day: 'Sab', orders: 30, revenue: 22400000 },
  { day: 'Min', orders: 15, revenue: 11200000 },
];

function KPICard({ icon: Icon, label, value, change, changeDir, color }) {
  return (
    <div className={`kpi-card ${color}`}>
      <div className="kpi-top">
        <div>
          <div className="kpi-label">{label}</div>
          <div className="kpi-value">{value}</div>
          {change && (
            <div className={`kpi-change ${changeDir}`}>
              {changeDir === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              {change}
            </div>
          )}
        </div>
        <div className={`kpi-icon ${color}`}><Icon size={20} /></div>
      </div>
    </div>
  );
}

const tooltipStyle = {
  contentStyle: {
    background: '#111827', border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: 8, fontSize: 12
  }
};

export default function Dashboard() {
  return (
    <>
      <Header title="Dashboard" breadcrumb="Ringkasan operasional logistik hari ini" />
      <div className="page-content fade-in">
        <div className="kpi-grid">
          <KPICard icon={Package} label="Total Order Hari Ini" value={kpiData.ordersToday} change="+12% vs kemarin" changeDir="up" color="blue" />
          <KPICard icon={CheckCircle2} label="Terkirim Hari Ini" value={kpiData.deliveredToday} change="83% completion" changeDir="up" color="green" />
          <KPICard icon={Clock} label="Rata-rata Waktu Kirim" value={`${kpiData.avgDeliveryTime} min`} change="-8% vs minggu lalu" changeDir="up" color="purple" />
          <KPICard icon={Target} label="On-Time Rate" value={formatPercent(kpiData.onTimeRate)} change="+2.1% vs bulan lalu" changeDir="up" color="cyan" />
          <KPICard icon={DollarSign} label="Biaya per Kirim" value={formatRupiah(kpiData.costPerDelivery)} change="-5% vs bulan lalu" changeDir="up" color="orange" />
          <KPICard icon={AlertTriangle} label="Stockout Rate" value={formatPercent(kpiData.stockoutRate)} change="-0.8% vs bulan lalu" changeDir="up" color="red" />
        </div>

        <div className="grid-2">
          <div className="card">
            <div className="card-header"><h3>📈 Order & Revenue Mingguan</h3></div>
            <div className="card-body">
              <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={dailyOrders}>
                  <defs>
                    <linearGradient id="gradBlue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="day" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip {...tooltipStyle} />
                  <Area type="monotone" dataKey="orders" stroke="#3b82f6" fill="url(#gradBlue)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card">
            <div className="card-header"><h3>📊 Status Order</h3></div>
            <div className="card-body" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={ordersByStatus} cx="50%" cy="50%" innerRadius={60} outerRadius={95}
                    paddingAngle={3} dataKey="value" stroke="none">
                    {ordersByStatus.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                  </Pie>
                  <Tooltip {...tooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ minWidth: 120 }}>
                {ordersByStatus.map((s, i) => (
                  <div key={s.name} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, fontSize: 12 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: COLORS[i] }} />
                    <span style={{ color: 'var(--text-secondary)' }}>{s.name}</span>
                    <span style={{ marginLeft: 'auto', fontWeight: 600 }}>{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid-2-1">
          <div className="card">
            <div className="card-header"><h3>💰 Tren Biaya Bulanan</h3></div>
            <div className="card-body">
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={costTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} tickFormatter={v => `${(v / 1e6).toFixed(0)}M`} />
                  <Tooltip {...tooltipStyle} formatter={v => formatRupiah(v)} />
                  <Bar dataKey="fuel" name="BBM" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="toll" name="Tol" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="driver" name="Driver" fill="#10b981" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="maintenance" name="Perawatan" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card">
            <div className="card-header"><h3>🔔 Alert Terbaru</h3></div>
            <div className="card-body">
              {alerts.slice(0, 5).map(a => (
                <div key={a.id} className="alert-item">
                  <div className={`alert-dot ${a.severity}`} />
                  <div>
                    <div className="alert-msg">{a.message}</div>
                    <div className="alert-time">{a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><h3>🛣️ Performa Rute</h3></div>
          <div className="card-body">
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Rute</th><th>Jarak (km)</th><th>Biaya Rata²</th>
                    <th>Waktu (min)</th><th>Order/Hari</th><th>Efisiensi</th>
                  </tr>
                </thead>
                <tbody>
                  {routePerformance.map(r => (
                    <tr key={r.route}>
                      <td style={{ fontWeight: 500 }}>{r.route}</td>
                      <td>{r.avgDistance}</td>
                      <td>{formatRupiah(r.avgCost)}</td>
                      <td>{r.avgTime}</td>
                      <td>{r.ordersPerDay}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div className="progress-bar" style={{ width: 80 }}>
                            <div className={`progress-fill ${r.efficiency >= 90 ? 'green' : r.efficiency >= 80 ? 'blue' : 'orange'}`}
                              style={{ width: `${r.efficiency}%` }} />
                          </div>
                          <span style={{ fontSize: 12, fontWeight: 600 }}>{r.efficiency}%</span>
                        </div>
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
