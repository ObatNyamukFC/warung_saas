import { useState } from 'react';
import Header from '../components/Header';
import { costTrends, routePerformance, orders } from '../data/mockData';
import { formatRupiah } from '../utils/helpers';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend
} from 'recharts';
import { DollarSign, TrendingDown, Percent, Route } from 'lucide-react';

const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b'];

const tooltipStyle = {
  contentStyle: { background: '#111827', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 8, fontSize: 12 }
};

// Cost breakdown aggregation
const costBreakdownPie = [
  { name: 'BBM', value: costTrends.reduce((s, c) => s + c.fuel, 0) },
  { name: 'Tol', value: costTrends.reduce((s, c) => s + c.toll, 0) },
  { name: 'Driver', value: costTrends.reduce((s, c) => s + c.driver, 0) },
  { name: 'Perawatan', value: costTrends.reduce((s, c) => s + c.maintenance, 0) },
];

const totalCost6mo = costBreakdownPie.reduce((s, c) => s + c.value, 0);
const avgCostPerDelivery = Math.round(totalCost6mo / 1247);
const deliveredOrders = orders.filter(o => o.status === 'delivered');
const avgOrderCost = deliveredOrders.length
  ? Math.round(deliveredOrders.reduce((s, o) => s + o.costBreakdown.total, 0) / deliveredOrders.length)
  : 0;

export default function Costs() {
  return (
    <>
      <Header title="Cost Analytics" breadcrumb="Analisis biaya logistik dan efisiensi" />
      <div className="page-content fade-in">
        <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
          <div className="kpi-card blue">
            <div className="kpi-top">
              <div><div className="kpi-label">Total Biaya (6 Bulan)</div><div className="kpi-value">{formatRupiah(totalCost6mo)}</div></div>
              <div className="kpi-icon blue"><DollarSign size={20} /></div>
            </div>
          </div>
          <div className="kpi-card green">
            <div className="kpi-top">
              <div><div className="kpi-label">Rata-rata / Kirim</div><div className="kpi-value">{formatRupiah(avgCostPerDelivery)}</div></div>
              <div className="kpi-icon green"><TrendingDown size={20} /></div>
            </div>
          </div>
          <div className="kpi-card orange">
            <div className="kpi-label">Biaya BBM (%)</div>
            <div className="kpi-value">{((costBreakdownPie[0].value / totalCost6mo) * 100).toFixed(0)}%</div>
          </div>
          <div className="kpi-card purple">
            <div className="kpi-top">
              <div><div className="kpi-label">Rute Termahal</div><div className="kpi-value" style={{ fontSize: 16 }}>JKT→Bogor</div></div>
              <div className="kpi-icon purple"><Route size={20} /></div>
            </div>
          </div>
        </div>

        <div className="grid-2">
          <div className="card">
            <div className="card-header"><h3>📈 Tren Biaya Bulanan</h3></div>
            <div className="card-body">
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={costTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} tickFormatter={v => `${(v / 1e6).toFixed(0)}M`} />
                  <Tooltip {...tooltipStyle} formatter={v => formatRupiah(v)} />
                  <Legend />
                  <Line type="monotone" dataKey="total" name="Total" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="fuel" name="BBM" stroke="#f59e0b" strokeWidth={1.5} strokeDasharray="5 3" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card">
            <div className="card-header"><h3>🥧 Breakdown Biaya</h3></div>
            <div className="card-body" style={{ display: 'flex', alignItems: 'center' }}>
              <ResponsiveContainer width="60%" height={280}>
                <PieChart>
                  <Pie data={costBreakdownPie} cx="50%" cy="50%" innerRadius={55} outerRadius={90}
                    paddingAngle={4} dataKey="value" stroke="none">
                    {costBreakdownPie.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                  </Pie>
                  <Tooltip {...tooltipStyle} formatter={v => formatRupiah(v)} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ flex: 1 }}>
                {costBreakdownPie.map((c, i) => (
                  <div key={c.name} style={{ marginBottom: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                      <div style={{ width: 10, height: 10, borderRadius: 3, background: COLORS[i] }} />
                      <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{c.name}</span>
                      <span style={{ marginLeft: 'auto', fontSize: 12, fontWeight: 600 }}>
                        {((c.value / totalCost6mo) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', paddingLeft: 18 }}>
                      {formatRupiah(c.value)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><h3>🛣️ Biaya per Rute</h3></div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={routePerformance} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis type="number" stroke="#64748b" fontSize={11} tickFormatter={v => formatRupiah(v)} />
                <YAxis type="category" dataKey="route" stroke="#64748b" fontSize={11} width={140} />
                <Tooltip {...tooltipStyle} formatter={v => formatRupiah(v)} />
                <Bar dataKey="avgCost" name="Biaya Rata²" fill="#3b82f6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </>
  );
}
