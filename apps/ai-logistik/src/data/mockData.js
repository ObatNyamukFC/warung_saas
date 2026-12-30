// ============================================
// AI LOGISTIK - Mock Data
// ============================================

// --- Warehouses ---
export const warehouses = [
  {
    id: 'WH-001',
    name: 'Gudang Utama Jakarta',
    location: { lat: -6.2088, lng: 106.8456 },
    address: 'Jl. Industri Raya No. 10, Jakarta Utara',
    capacity: 10000,
    currentStock: 7520,
    type: 'main',
    status: 'active',
  },
  {
    id: 'WH-002',
    name: 'Gudang Tangerang',
    location: { lat: -6.1781, lng: 106.63, },
    address: 'Jl. Raya Serpong KM 8, Tangerang',
    capacity: 5000,
    currentStock: 3200,
    type: 'regional',
    status: 'active',
  },
  {
    id: 'WH-003',
    name: 'Gudang Bekasi',
    location: { lat: -6.2383, lng: 106.9756 },
    address: 'Jl. Raya Industri No. 22, Bekasi',
    capacity: 6000,
    currentStock: 4100,
    type: 'regional',
    status: 'active',
  },
  {
    id: 'WH-004',
    name: 'Hub Depok',
    location: { lat: -6.4025, lng: 106.7942 },
    address: 'Jl. Margonda Raya No. 50, Depok',
    capacity: 3000,
    currentStock: 1800,
    type: 'hub',
    status: 'active',
  },
];

// --- Products ---
export const products = [
  { id: 'PRD-001', name: 'Minyak Goreng 1L', category: 'Minyak', weight: 1.0, price: 18000, unit: 'botol' },
  { id: 'PRD-002', name: 'Beras Premium 5kg', category: 'Beras', weight: 5.0, price: 65000, unit: 'karung' },
  { id: 'PRD-003', name: 'Gula Pasir 1kg', category: 'Gula', weight: 1.0, price: 14000, unit: 'pack' },
  { id: 'PRD-004', name: 'Tepung Terigu 1kg', category: 'Tepung', weight: 1.0, price: 12000, unit: 'pack' },
  { id: 'PRD-005', name: 'Mie Instan Box', category: 'Mie', weight: 2.5, price: 95000, unit: 'box' },
  { id: 'PRD-006', name: 'Kecap Manis 600ml', category: 'Bumbu', weight: 0.7, price: 22000, unit: 'botol' },
  { id: 'PRD-007', name: 'Sabun Mandi 100g', category: 'Toiletries', weight: 0.12, price: 5000, unit: 'pcs' },
  { id: 'PRD-008', name: 'Deterjen 1kg', category: 'Cleaning', weight: 1.0, price: 25000, unit: 'pack' },
  { id: 'PRD-009', name: 'Susu UHT 1L', category: 'Minuman', weight: 1.1, price: 17000, unit: 'kotak' },
  { id: 'PRD-010', name: 'Air Mineral Box', category: 'Minuman', weight: 7.2, price: 42000, unit: 'box' },
];

// --- Suppliers ---
export const suppliers = [
  {
    id: 'SUP-001', name: 'PT. Minyak Sejahtera', location: { lat: -6.15, lng: 106.7 },
    products: ['PRD-001'], leadTime: 2, rating: 8.5, onTimeRate: 92,
    address: 'Kawasan Industri Jatake, Tangerang',
  },
  {
    id: 'SUP-002', name: 'CV. Beras Nusantara', location: { lat: -6.75, lng: 107.0 },
    products: ['PRD-002'], leadTime: 3, rating: 7.8, onTimeRate: 85,
    address: 'Karawang, Jawa Barat',
  },
  {
    id: 'SUP-003', name: 'PT. Gula Manis Indonesia', location: { lat: -7.27, lng: 112.75 },
    products: ['PRD-003'], leadTime: 5, rating: 9.0, onTimeRate: 95,
    address: 'Surabaya, Jawa Timur',
  },
  {
    id: 'SUP-004', name: 'PT. Bogasari', location: { lat: -6.1, lng: 106.85 },
    products: ['PRD-004'], leadTime: 1, rating: 9.5, onTimeRate: 98,
    address: 'Cilincing, Jakarta Utara',
  },
  {
    id: 'SUP-005', name: 'PT. Indofood CBP', location: { lat: -6.3, lng: 106.9 },
    products: ['PRD-005', 'PRD-006'], leadTime: 2, rating: 9.2, onTimeRate: 96,
    address: 'Cibitung, Bekasi',
  },
];

// --- Vehicles ---
export const vehicles = [
  {
    id: 'VH-001', plate: 'B 1234 XY', type: 'Van', capacity: 1500,
    fuelEfficiency: 8, status: 'active', currentLocation: { lat: -6.21, lng: 106.85 },
    mileage: 45200, lastMaintenance: '2024-05-15', maintenanceDue: 50000,
  },
  {
    id: 'VH-002', plate: 'B 5678 AB', type: 'Truck', capacity: 5000,
    fuelEfficiency: 5, status: 'active', currentLocation: { lat: -6.18, lng: 106.63 },
    mileage: 78500, lastMaintenance: '2024-06-01', maintenanceDue: 80000,
  },
  {
    id: 'VH-003', plate: 'B 9012 CD', type: 'Motor', capacity: 50,
    fuelEfficiency: 30, status: 'active', currentLocation: { lat: -6.24, lng: 106.98 },
    mileage: 12300, lastMaintenance: '2024-06-10', maintenanceDue: 15000,
  },
  {
    id: 'VH-004', plate: 'B 3456 EF', type: 'Van', capacity: 1500,
    fuelEfficiency: 8, status: 'maintenance', currentLocation: { lat: -6.21, lng: 106.85 },
    mileage: 62100, lastMaintenance: '2024-06-18', maintenanceDue: 65000,
  },
  {
    id: 'VH-005', plate: 'B 7890 GH', type: 'Truck', capacity: 8000,
    fuelEfficiency: 4, status: 'active', currentLocation: { lat: -6.40, lng: 106.79 },
    mileage: 95800, lastMaintenance: '2024-05-20', maintenanceDue: 100000,
  },
  {
    id: 'VH-006', plate: 'B 2345 IJ', type: 'Motor', capacity: 50,
    fuelEfficiency: 30, status: 'active', currentLocation: { lat: -6.17, lng: 106.82 },
    mileage: 8700, lastMaintenance: '2024-06-05', maintenanceDue: 10000,
  },
];

// --- Drivers ---
export const drivers = [
  {
    id: 'DRV-001', name: 'Budi Santoso', phone: '081234567890',
    vehicleId: 'VH-001', status: 'on_duty', rating: 4.8,
    deliveriesCompleted: 342, activeOrders: 3,
  },
  {
    id: 'DRV-002', name: 'Agus Setiawan', phone: '081234567891',
    vehicleId: 'VH-002', status: 'on_duty', rating: 4.5,
    deliveriesCompleted: 215, activeOrders: 2,
  },
  {
    id: 'DRV-003', name: 'Wahyu Pratama', phone: '081234567892',
    vehicleId: 'VH-003', status: 'available', rating: 4.9,
    deliveriesCompleted: 128, activeOrders: 0,
  },
  {
    id: 'DRV-004', name: 'Eko Prasetyo', phone: '081234567893',
    vehicleId: 'VH-005', status: 'on_duty', rating: 4.3,
    deliveriesCompleted: 489, activeOrders: 4,
  },
  {
    id: 'DRV-005', name: 'Rudi Hartono', phone: '081234567894',
    vehicleId: 'VH-006', status: 'available', rating: 4.7,
    deliveriesCompleted: 67, activeOrders: 0,
  },
];

// --- Warung/Toko Destinations ---
export const warungs = [
  { id: 'WRG-001', name: 'Warung Barokah', location: { lat: -6.2200, lng: 106.8300 }, address: 'Jl. Kebon Jeruk No. 5', area: 'Jakarta Barat' },
  { id: 'WRG-002', name: 'Toko Sejahtera', location: { lat: -6.1950, lng: 106.8200 }, address: 'Jl. Grogol Raya No. 12', area: 'Jakarta Barat' },
  { id: 'WRG-003', name: 'Warung Makmur', location: { lat: -6.2500, lng: 106.8700 }, address: 'Jl. Tebet Raya No. 8', area: 'Jakarta Selatan' },
  { id: 'WRG-004', name: 'Toko Maju Jaya', location: { lat: -6.1700, lng: 106.9000 }, address: 'Jl. Sunter Agung No. 3', area: 'Jakarta Utara' },
  { id: 'WRG-005', name: 'Warung Berkah', location: { lat: -6.2600, lng: 106.7800 }, address: 'Jl. Ciledug Raya No. 15', area: 'Tangerang' },
  { id: 'WRG-006', name: 'Toko Abadi', location: { lat: -6.3000, lng: 106.8500 }, address: 'Jl. Raya Pasar Minggu No. 20', area: 'Jakarta Selatan' },
  { id: 'WRG-007', name: 'Warung Sentosa', location: { lat: -6.2300, lng: 106.9500 }, address: 'Jl. Jatiwaringin No. 7', area: 'Bekasi' },
  { id: 'WRG-008', name: 'Toko Harapan', location: { lat: -6.3500, lng: 106.8300 }, address: 'Jl. Raya Sawangan No. 11', area: 'Depok' },
  { id: 'WRG-009', name: 'Warung Murah Meriah', location: { lat: -6.1800, lng: 106.7500 }, address: 'Jl. BSD Raya No. 9', area: 'Tangerang Selatan' },
  { id: 'WRG-010', name: 'Toko Prima', location: { lat: -6.2100, lng: 106.9200 }, address: 'Jl. Pondok Gede No. 4', area: 'Bekasi' },
  { id: 'WRG-011', name: 'Warung Nusantara', location: { lat: -6.1600, lng: 106.8600 }, address: 'Jl. Kemayoran No. 18', area: 'Jakarta Pusat' },
  { id: 'WRG-012', name: 'Toko Sumber Rezeki', location: { lat: -6.2700, lng: 106.9100 }, address: 'Jl. Condet Raya No. 6', area: 'Jakarta Timur' },
];

// --- Orders ---
const statusOptions = ['pending', 'processing', 'in_transit', 'delivered', 'cancelled'];
const urgencyOptions = ['normal', 'urgent', 'same_day'];

function generateOrders() {
  const orders = [];
  const now = new Date();

  for (let i = 1; i <= 50; i++) {
    const warung = warungs[Math.floor(Math.random() * warungs.length)];
    const warehouse = warehouses[Math.floor(Math.random() * warehouses.length)];
    const driver = drivers[Math.floor(Math.random() * drivers.length)];
    const itemCount = Math.floor(Math.random() * 4) + 1;
    const items = [];
    const usedProducts = new Set();

    for (let j = 0; j < itemCount; j++) {
      let product;
      do {
        product = products[Math.floor(Math.random() * products.length)];
      } while (usedProducts.has(product.id));
      usedProducts.add(product.id);

      const qty = Math.floor(Math.random() * 20) + 1;
      items.push({
        productId: product.id,
        productName: product.name,
        qty,
        weight: product.weight * qty,
        subtotal: product.price * qty,
      });
    }

    const totalWeight = items.reduce((sum, item) => sum + item.weight, 0);
    const totalValue = items.reduce((sum, item) => sum + item.subtotal, 0);
    const status = i <= 5 ? 'pending' : i <= 15 ? 'processing' : i <= 30 ? 'in_transit' : i <= 45 ? 'delivered' : 'cancelled';
    const urgency = urgencyOptions[Math.floor(Math.random() * urgencyOptions.length)];

    const distance = (Math.random() * 25 + 3).toFixed(1);
    const fuelCost = Math.round(distance * 2500);
    const tollCost = distance > 15 ? 15000 : 0;
    const driverAllowance = 25000;
    const deliveryCost = fuelCost + tollCost + driverAllowance;

    const orderDate = new Date(now);
    orderDate.setDate(orderDate.getDate() - Math.floor(Math.random() * 14));

    const eta = new Date(orderDate);
    eta.setHours(eta.getHours() + Math.floor(Math.random() * 6) + 2);

    orders.push({
      id: `ORD-${String(i).padStart(3, '0')}`,
      warungId: warung.id,
      warungName: warung.name,
      warungLocation: warung.location,
      warungAddress: warung.address,
      warehouseId: warehouse.id,
      warehouseName: warehouse.name,
      driverId: status === 'pending' ? null : driver.id,
      driverName: status === 'pending' ? null : driver.name,
      items,
      totalWeight: Math.round(totalWeight * 10) / 10,
      totalValue,
      status,
      urgency,
      distance: parseFloat(distance),
      costBreakdown: {
        fuel: fuelCost,
        toll: tollCost,
        driverAllowance,
        total: deliveryCost,
      },
      orderDate: orderDate.toISOString().split('T')[0],
      eta: eta.toISOString().slice(0, 16).replace('T', ' '),
      createdAt: orderDate.toISOString(),
    });
  }

  return orders;
}

export const orders = generateOrders();

// --- Inventory ---
function generateInventory() {
  const inventory = [];

  for (const wh of warehouses) {
    for (const prod of products) {
      const qty = Math.floor(Math.random() * 500) + 10;
      const velocity = Math.floor(Math.random() * 30) + 5; // units per day
      const daysUntilEmpty = Math.round(qty / velocity);
      const reorderPoint = velocity * 3; // 3 days lead time

      inventory.push({
        id: `INV-${wh.id}-${prod.id}`,
        warehouseId: wh.id,
        warehouseName: wh.name,
        productId: prod.id,
        productName: prod.name,
        category: prod.category,
        qty,
        velocity,
        daysUntilEmpty,
        reorderPoint,
        status: qty <= reorderPoint ? 'critical' : qty <= reorderPoint * 2 ? 'low' : 'healthy',
        lastUpdated: new Date().toISOString(),
      });
    }
  }

  return inventory;
}

export const inventory = generateInventory();

// --- Cost Data (Monthly Trends) ---
export const costTrends = [
  { month: 'Jan', fuel: 12500000, toll: 3200000, driver: 8500000, maintenance: 2100000, total: 26300000 },
  { month: 'Feb', fuel: 11800000, toll: 2900000, driver: 8200000, maintenance: 1800000, total: 24700000 },
  { month: 'Mar', fuel: 13200000, toll: 3500000, driver: 9100000, maintenance: 3200000, total: 29000000 },
  { month: 'Apr', fuel: 12100000, toll: 3100000, driver: 8800000, maintenance: 1500000, total: 25500000 },
  { month: 'Mei', fuel: 14500000, toll: 3800000, driver: 9500000, maintenance: 2800000, total: 30600000 },
  { month: 'Jun', fuel: 13800000, toll: 3600000, driver: 9200000, maintenance: 2200000, total: 28800000 },
];

// --- Route Performance ---
export const routePerformance = [
  { route: 'Jakarta → Tangerang', avgDistance: 22, avgCost: 45000, avgTime: 65, ordersPerDay: 12, efficiency: 87 },
  { route: 'Jakarta → Bekasi', avgDistance: 18, avgCost: 38000, avgTime: 55, ordersPerDay: 15, efficiency: 92 },
  { route: 'Jakarta → Depok', avgDistance: 15, avgCost: 32000, avgTime: 45, ordersPerDay: 10, efficiency: 85 },
  { route: 'Jakarta → Bogor', avgDistance: 55, avgCost: 95000, avgTime: 120, ordersPerDay: 5, efficiency: 72 },
  { route: 'Tangerang → BSD', avgDistance: 12, avgCost: 28000, avgTime: 35, ordersPerDay: 8, efficiency: 90 },
];

// --- KPI Dashboard Data ---
export const kpiData = {
  totalOrders: 1247,
  ordersToday: 42,
  deliveredToday: 35,
  pendingOrders: 7,
  onTimeRate: 91.5,
  avgDeliveryTime: 52, // minutes
  totalRevenue: 185000000,
  totalCost: 28800000,
  costPerDelivery: 23500,
  driverUtilization: 82,
  routeEfficiency: 88,
  stockoutRate: 3.2,
  activeVehicles: 4,
  totalVehicles: 6,
};

// --- Demand Forecast (Weekly) ---
export const demandForecast = [
  { week: 'W1', actual: 280, predicted: 275, confidence: 92 },
  { week: 'W2', actual: 310, predicted: 305, confidence: 89 },
  { week: 'W3', actual: 295, predicted: 300, confidence: 91 },
  { week: 'W4', actual: 340, predicted: 330, confidence: 87 },
  { week: 'W5', actual: null, predicted: 355, confidence: 85 },
  { week: 'W6', actual: null, predicted: 380, confidence: 82 },
  { week: 'W7', actual: null, predicted: 365, confidence: 80 },
  { week: 'W8', actual: null, predicted: 390, confidence: 78 },
];

// --- Alerts ---
export const alerts = [
  { id: 1, type: 'stock_critical', severity: 'high', message: 'Stok Minyak Goreng 1L di Gudang Tangerang tinggal 15 unit', time: '5 menit lalu', read: false },
  { id: 2, type: 'delivery_delay', severity: 'medium', message: 'ORD-023 estimasi terlambat 30 menit (macet Jl. TB Simatupang)', time: '12 menit lalu', read: false },
  { id: 3, type: 'vehicle_maintenance', severity: 'medium', message: 'VH-002 mendekati jadwal maintenance (78.5k / 80k km)', time: '1 jam lalu', read: false },
  { id: 4, type: 'cost_anomaly', severity: 'low', message: 'Biaya rute Jakarta-Bogor 40% lebih tinggi dari rata-rata minggu ini', time: '2 jam lalu', read: true },
  { id: 5, type: 'stock_critical', severity: 'high', message: 'Stok Beras Premium 5kg di Hub Depok mencapai reorder point', time: '3 jam lalu', read: true },
  { id: 6, type: 'driver_anomaly', severity: 'medium', message: 'DRV-004 berhenti 25 menit di lokasi tidak terjadwal', time: '4 jam lalu', read: true },
];
