import { useState, useMemo } from 'react';
import Header from '../components/Header';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import { warehouses, warungs, orders } from '../data/mockData';
import { optimizeRoute, haversineDistance, formatRupiah } from '../utils/helpers';
import { Play, RotateCcw } from 'lucide-react';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet default icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const whIcon = new L.DivIcon({
  html: '<div style="background:#3b82f6;width:28px;height:28px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:14px;border:2px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3)">🏭</div>',
  iconSize: [28, 28], className: '',
});

const wrgIcon = new L.DivIcon({
  html: '<div style="background:#10b981;width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;border:2px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3)">🏪</div>',
  iconSize: [22, 22], className: '',
});

export default function Routing() {
  const [selectedWarehouse, setSelectedWarehouse] = useState(warehouses[0].id);
  const [optimizedRoute, setOptimizedRoute] = useState(null);

  const wh = warehouses.find(w => w.id === selectedWarehouse);
  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'processing');
  const destinations = pendingOrders.map(o => ({
    ...o,
    location: o.warungLocation,
  }));

  const handleOptimize = () => {
    if (!wh || destinations.length === 0) return;
    const route = optimizeRoute(wh.location, destinations);
    let totalDist = 0;
    let prev = wh.location;
    const routeWithDist = route.map(stop => {
      const d = haversineDistance(prev.lat, prev.lng, stop.location.lat, stop.location.lng);
      totalDist += d;
      prev = stop.location;
      return { ...stop, distFromPrev: d.toFixed(1) };
    });
    setOptimizedRoute({ stops: routeWithDist, totalDistance: totalDist.toFixed(1) });
  };

  const polylinePositions = useMemo(() => {
    if (!optimizedRoute || !wh) return [];
    const positions = [[wh.location.lat, wh.location.lng]];
    optimizedRoute.stops.forEach(s => positions.push([s.location.lat, s.location.lng]));
    return positions;
  }, [optimizedRoute, wh]);

  return (
    <>
      <Header title="Route Optimizer" breadcrumb="Optimasi rute pengiriman multi-stop" />
      <div className="page-content fade-in">
        <div className="toolbar">
          <div className="toolbar-left">
            <select className="filter-select" value={selectedWarehouse} onChange={e => setSelectedWarehouse(e.target.value)}>
              {warehouses.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
            </select>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              {destinations.length} order menunggu pengiriman
            </span>
          </div>
          <div className="toolbar-right">
            <button className="btn btn-secondary btn-sm" onClick={() => setOptimizedRoute(null)}>
              <RotateCcw size={14} /> Reset
            </button>
            <button className="btn btn-primary btn-sm" onClick={handleOptimize}>
              <Play size={14} /> Optimasi Rute
            </button>
          </div>
        </div>

        <div className="grid-2-1">
          <div className="card" style={{ overflow: 'hidden' }}>
            <MapContainer center={[-6.22, 106.85]} zoom={11} style={{ height: 520, borderRadius: 'var(--radius-lg)' }}>
              <TileLayer
                attribution='&copy; <a href="https://carto.com">CARTO</a>'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              />
              {warehouses.map(w => (
                <Marker key={w.id} position={[w.location.lat, w.location.lng]} icon={whIcon}>
                  <Popup><b>{w.name}</b><br />{w.address}</Popup>
                </Marker>
              ))}
              {warungs.map(w => (
                <Marker key={w.id} position={[w.location.lat, w.location.lng]} icon={wrgIcon}>
                  <Popup><b>{w.name}</b><br />{w.address}</Popup>
                </Marker>
              ))}
              {polylinePositions.length > 1 && (
                <Polyline positions={polylinePositions} pathOptions={{ color: '#3b82f6', weight: 3, dashArray: '8 6', opacity: 0.8 }} />
              )}
            </MapContainer>
          </div>

          <div className="card">
            <div className="card-header">
              <h3>📋 Rute Optimal</h3>
              {optimizedRoute && <span style={{ fontSize: 12, color: 'var(--accent-green)' }}>{optimizedRoute.totalDistance} km total</span>}
            </div>
            <div className="card-body" style={{ maxHeight: 460, overflowY: 'auto' }}>
              {!optimizedRoute ? (
                <div className="empty-state"><p>Klik "Optimasi Rute" untuk menghitung rute terbaik</p></div>
              ) : (
                <div>
                  <div style={{ padding: '10px 12px', background: 'var(--accent-blue-glow)', borderRadius: 'var(--radius-sm)', marginBottom: 12, fontSize: 13 }}>
                    🏭 <b>Start:</b> {wh.name}
                  </div>
                  {optimizedRoute.stops.map((stop, i) => (
                    <div key={stop.id} style={{
                      padding: '10px 12px', borderLeft: '2px solid var(--accent-blue)',
                      marginLeft: 8, marginBottom: 4, fontSize: 13
                    }}>
                      <div style={{ fontWeight: 600, marginBottom: 2 }}>
                        {i + 1}. {stop.warungName}
                      </div>
                      <div style={{ color: 'var(--text-muted)', fontSize: 11 }}>
                        +{stop.distFromPrev} km • {stop.items.length} item • {formatRupiah(stop.costBreakdown.total)}
                      </div>
                    </div>
                  ))}
                  <div style={{ padding: 12, background: 'var(--bg-glass)', borderRadius: 'var(--radius-sm)', marginTop: 12, fontSize: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <span>Total Jarak</span><b>{optimizedRoute.totalDistance} km</b>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <span>Total Stop</span><b>{optimizedRoute.stops.length}</b>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Est. Biaya BBM</span><b>{formatRupiah(parseFloat(optimizedRoute.totalDistance) * 2500)}</b>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
