// ============================================
// AI LOGISTIK - Utility Functions
// ============================================

/**
 * Format Indonesian Rupiah
 */
export function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format compact number (e.g., 1.2M, 500K)
 */
export function formatCompact(num) {
  if (num >= 1_000_000_000) return `${(num / 1_000_000_000).toFixed(1)}B`;
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return num.toString();
}

/**
 * Format percentage
 */
export function formatPercent(value, decimals = 1) {
  return `${value.toFixed(decimals)}%`;
}

/**
 * Get status color class
 */
export function getStatusColor(status) {
  const colors = {
    pending: 'status-pending',
    processing: 'status-processing',
    in_transit: 'status-transit',
    delivered: 'status-delivered',
    cancelled: 'status-cancelled',
    active: 'status-active',
    maintenance: 'status-maintenance',
    on_duty: 'status-transit',
    available: 'status-active',
    critical: 'status-cancelled',
    low: 'status-pending',
    healthy: 'status-delivered',
  };
  return colors[status] || 'status-default';
}

/**
 * Get status label in Indonesian
 */
export function getStatusLabel(status) {
  const labels = {
    pending: 'Menunggu',
    processing: 'Diproses',
    in_transit: 'Dalam Pengiriman',
    delivered: 'Terkirim',
    cancelled: 'Dibatalkan',
    active: 'Aktif',
    maintenance: 'Perawatan',
    on_duty: 'Bertugas',
    available: 'Tersedia',
    critical: 'Kritis',
    low: 'Rendah',
    healthy: 'Sehat',
    same_day: 'Same Day',
    urgent: 'Urgent',
    normal: 'Normal',
  };
  return labels[status] || status;
}

/**
 * Calculate Haversine distance between two coordinates
 */
export function haversineDistance(lat1, lng1, lat2, lng2) {
  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Simple nearest-neighbor TSP route optimizer
 */
export function optimizeRoute(origin, destinations) {
  const unvisited = [...destinations];
  const route = [];
  let current = origin;

  while (unvisited.length > 0) {
    let nearestIdx = 0;
    let nearestDist = Infinity;

    for (let i = 0; i < unvisited.length; i++) {
      const dist = haversineDistance(
        current.lat,
        current.lng,
        unvisited[i].location.lat,
        unvisited[i].location.lng
      );
      if (dist < nearestDist) {
        nearestDist = dist;
        nearestIdx = i;
      }
    }

    route.push(unvisited[nearestIdx]);
    current = { lat: unvisited[nearestIdx].location.lat, lng: unvisited[nearestIdx].location.lng };
    unvisited.splice(nearestIdx, 1);
  }

  return route;
}

/**
 * Calculate delivery cost
 */
export function calculateDeliveryCost(distanceKm, urgency, vehicleType) {
  const fuelRates = { Motor: 800, Van: 2500, Truck: 3500 };
  const fuelCost = distanceKm * (fuelRates[vehicleType] || 2500);
  const tollCost = distanceKm > 15 ? 15000 : 0;
  const driverAllowance = 25000;

  let urgencyMultiplier = 1;
  if (urgency === 'urgent') urgencyMultiplier = 1.3;
  if (urgency === 'same_day') urgencyMultiplier = 1.5;

  const baseCost = fuelCost + tollCost + driverAllowance;
  return Math.round(baseCost * urgencyMultiplier);
}

/**
 * Calculate ETA
 */
export function calculateETA(distanceKm, vehicleType) {
  const speeds = { Motor: 25, Van: 20, Truck: 15 }; // avg km/h in city
  const speed = speeds[vehicleType] || 20;
  const timeMinutes = (distanceKm / speed) * 60;
  return Math.round(timeMinutes);
}

/**
 * Format date to Indonesian locale
 */
export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Format relative time
 */
export function timeAgo(date) {
  const now = new Date();
  const diff = now - new Date(date);
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (minutes < 1) return 'Baru saja';
  if (minutes < 60) return `${minutes} menit lalu`;
  if (hours < 24) return `${hours} jam lalu`;
  return `${days} hari lalu`;
}

/**
 * Generate unique ID
 */
export function generateId(prefix) {
  const num = Math.floor(Math.random() * 9000) + 1000;
  return `${prefix}-${num}`;
}
