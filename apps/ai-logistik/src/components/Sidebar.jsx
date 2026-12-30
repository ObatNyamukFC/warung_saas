import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Package, MapPin, DollarSign,
  Warehouse, Truck, Users, BarChart3, Bell,
  Settings, TrendingUp, AlertTriangle
} from 'lucide-react';

const navItems = [
  { section: 'Utama', items: [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/orders', icon: Package, label: 'Order Management', badge: 7 },
    { to: '/routing', icon: MapPin, label: 'Route Optimizer' },
  ]},
  { section: 'Operasional', items: [
    { to: '/inventory', icon: Warehouse, label: 'Inventory', badge: 3 },
    { to: '/vehicles', icon: Truck, label: 'Kendaraan' },
    { to: '/drivers', icon: Users, label: 'Driver' },
  ]},
  { section: 'Analitik', items: [
    { to: '/costs', icon: DollarSign, label: 'Cost Analytics' },
    { to: '/forecast', icon: TrendingUp, label: 'Demand Forecast' },
    { to: '/reports', icon: BarChart3, label: 'Laporan' },
  ]},
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">🚛</div>
        <div>
          <h1>AI LOGISTIK</h1>
          <span>Supply Chain Intelligence</span>
        </div>
      </div>
      <nav className="sidebar-nav">
        {navItems.map((section) => (
          <div key={section.section} className="nav-section">
            <div className="nav-section-title">{section.section}</div>
            {section.items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              >
                <item.icon size={18} />
                {item.label}
                {item.badge && <span className="nav-badge">{item.badge}</span>}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
    </aside>
  );
}
