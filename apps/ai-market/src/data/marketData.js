// ── Price Tracking Data ──────────────────────────────────────────
export const priceCategories = [
  { id: 'fmcg', name: 'FMCG', icon: '🛒' },
  { id: 'fnb', name: 'Food & Beverage', icon: '🍔' },
  { id: 'electronics', name: 'Electronics', icon: '📱' },
  { id: 'fashion', name: 'Fashion', icon: '👕' },
  { id: 'health', name: 'Health & Beauty', icon: '💊' },
];

export const products = [
  {
    id: 1, name: 'Minyak Goreng (2L)', category: 'fmcg', unit: 'pcs',
    currentPrice: 35000, previousPrice: 34000, margin: 20,
    prices: {
      'Jakarta': 35000, 'Bandung': 34500, 'Surabaya': 36200,
      'Medan': 37000, 'Makassar': 36800, 'Semarang': 35500,
    },
    priceHistory: [
      { month: 'Jan', price: 32000 }, { month: 'Feb', price: 32500 },
      { month: 'Mar', price: 33000 }, { month: 'Apr', price: 33500 },
      { month: 'May', price: 34000 }, { month: 'Jun', price: 35000 },
    ],
    trend: 'up', trendPercent: 2.8, volatility: 'medium',
    recommendedPrice: 35500, marginBenchmark: '18-22%',
  },
  {
    id: 2, name: 'Beras Premium (5kg)', category: 'fmcg', unit: 'pcs',
    currentPrice: 72000, previousPrice: 70000, margin: 15,
    prices: {
      'Jakarta': 72000, 'Bandung': 71000, 'Surabaya': 73500,
      'Medan': 74000, 'Makassar': 75000, 'Semarang': 72500,
    },
    priceHistory: [
      { month: 'Jan', price: 68000 }, { month: 'Feb', price: 69000 },
      { month: 'Mar', price: 69500 }, { month: 'Apr', price: 70000 },
      { month: 'May', price: 70000 }, { month: 'Jun', price: 72000 },
    ],
    trend: 'up', trendPercent: 2.9, volatility: 'low',
    recommendedPrice: 73000, marginBenchmark: '12-18%',
  },
  {
    id: 3, name: 'Gula Pasir (1kg)', category: 'fmcg', unit: 'pcs',
    currentPrice: 16500, previousPrice: 16000, margin: 18,
    prices: {
      'Jakarta': 16500, 'Bandung': 16200, 'Surabaya': 17000,
      'Medan': 17200, 'Makassar': 17500, 'Semarang': 16800,
    },
    priceHistory: [
      { month: 'Jan', price: 15000 }, { month: 'Feb', price: 15200 },
      { month: 'Mar', price: 15500 }, { month: 'Apr', price: 16000 },
      { month: 'May', price: 16000 }, { month: 'Jun', price: 16500 },
    ],
    trend: 'up', trendPercent: 3.1, volatility: 'medium',
    recommendedPrice: 16800, marginBenchmark: '15-20%',
  },
  {
    id: 4, name: 'Kopi Sachet (10pcs)', category: 'fnb', unit: 'pack',
    currentPrice: 22000, previousPrice: 22500, margin: 25,
    prices: {
      'Jakarta': 22000, 'Bandung': 21500, 'Surabaya': 22500,
      'Medan': 23000, 'Makassar': 23500, 'Semarang': 22200,
    },
    priceHistory: [
      { month: 'Jan', price: 23000 }, { month: 'Feb', price: 23000 },
      { month: 'Mar', price: 22800 }, { month: 'Apr', price: 22500 },
      { month: 'May', price: 22500 }, { month: 'Jun', price: 22000 },
    ],
    trend: 'down', trendPercent: -2.2, volatility: 'low',
    recommendedPrice: 21800, marginBenchmark: '22-28%',
  },
  {
    id: 5, name: 'Indomie (1 dus)', category: 'fmcg', unit: 'dus',
    currentPrice: 115000, previousPrice: 112000, margin: 12,
    prices: {
      'Jakarta': 115000, 'Bandung': 114000, 'Surabaya': 116000,
      'Medan': 118000, 'Makassar': 119000, 'Semarang': 115500,
    },
    priceHistory: [
      { month: 'Jan', price: 108000 }, { month: 'Feb', price: 109000 },
      { month: 'Mar', price: 110000 }, { month: 'Apr', price: 112000 },
      { month: 'May', price: 112000 }, { month: 'Jun', price: 115000 },
    ],
    trend: 'up', trendPercent: 2.7, volatility: 'low',
    recommendedPrice: 116000, marginBenchmark: '10-15%',
  },
  {
    id: 6, name: 'Susu UHT (1L)', category: 'fnb', unit: 'pcs',
    currentPrice: 18500, previousPrice: 18000, margin: 22,
    prices: {
      'Jakarta': 18500, 'Bandung': 18000, 'Surabaya': 19000,
      'Medan': 19500, 'Makassar': 19200, 'Semarang': 18700,
    },
    priceHistory: [
      { month: 'Jan', price: 17000 }, { month: 'Feb', price: 17200 },
      { month: 'Mar', price: 17500 }, { month: 'Apr', price: 18000 },
      { month: 'May', price: 18000 }, { month: 'Jun', price: 18500 },
    ],
    trend: 'up', trendPercent: 2.8, volatility: 'low',
    recommendedPrice: 18800, marginBenchmark: '20-25%',
  },
];

// ── Competitor Data ──────────────────────────────────────────────
export const competitors = [
  {
    id: 1, name: 'Alfamart', sector: 'Retail',
    logo: '🏪', color: '#e74c3c',
    marketShare: 28.5, revenue: '92T', growth: 8.2,
    strengths: ['Network terluas', 'Brand awareness tinggi', 'Partnership kuat'],
    weaknesses: ['Margin tipis', 'Inovasi digital lambat'],
    threat: 'high', pricePosition: 'competitive',
    productRange: 4200, storeCount: 18900,
    sentiment: 72, recentNews: [
      { title: 'Alfamart ekspansi ke Kalimantan Utara', date: '2026-06-15', impact: 'positive' },
      { title: 'Program loyalty baru diluncurkan', date: '2026-06-10', impact: 'positive' },
    ],
  },
  {
    id: 2, name: 'Indomaret', sector: 'Retail',
    logo: '🏬', color: '#3498db',
    marketShare: 30.2, revenue: '98T', growth: 7.5,
    strengths: ['Jaringan terbesar', 'Sistem supply chain matang', 'Digital payment integration'],
    weaknesses: ['Store format monoton', 'Produk private label terbatas'],
    threat: 'high', pricePosition: 'competitive',
    productRange: 4500, storeCount: 21000,
    sentiment: 75, recentNews: [
      { title: 'Indomaret luncurkan fitur same-day delivery', date: '2026-06-12', impact: 'positive' },
      { title: 'Partnership dengan GoPay untuk cashback', date: '2026-06-08', impact: 'neutral' },
    ],
  },
  {
    id: 3, name: 'Tokopedia', sector: 'E-commerce',
    logo: '🛍️', color: '#27ae60',
    marketShare: 22.8, revenue: '45T', growth: 12.5,
    strengths: ['Platform ekosistem GoTo', 'User base besar', 'Data analytics kuat'],
    weaknesses: ['Profitability rendah', 'Persaingan ketat dengan Shopee'],
    threat: 'medium', pricePosition: 'aggressive',
    productRange: 350000000, storeCount: 14000000,
    sentiment: 68, recentNews: [
      { title: 'Tokopedia fokus profitabilitas Q3', date: '2026-06-14', impact: 'neutral' },
      { title: 'Integrasi AI untuk rekomendasi produk', date: '2026-06-05', impact: 'positive' },
    ],
  },
  {
    id: 4, name: 'Shopee', sector: 'E-commerce',
    logo: '🧡', color: '#f39c12',
    marketShare: 35.1, revenue: '52T', growth: 15.2,
    strengths: ['Market share tertinggi', 'Agressive marketing', 'Free shipping subsidy'],
    weaknesses: ['Cash burn tinggi', 'Seller quality inconsistent'],
    threat: 'high', pricePosition: 'aggressive',
    productRange: 500000000, storeCount: 18000000,
    sentiment: 65, recentNews: [
      { title: 'Shopee kurangi subsidi gratis ongkir', date: '2026-06-16', impact: 'negative' },
      { title: 'Ekspansi Shopee Food ke 10 kota baru', date: '2026-06-11', impact: 'positive' },
    ],
  },
  {
    id: 5, name: 'Mitra Bukalapak', sector: 'Warung-tech',
    logo: '🏠', color: '#9b59b6',
    marketShare: 8.5, revenue: '12T', growth: 18.7,
    strengths: ['Fokus UMKM', 'Model O2O inovatif', 'Government support'],
    weaknesses: ['Scale masih kecil', 'Funding terbatas post-IPO'],
    threat: 'medium', pricePosition: 'value',
    productRange: 15000, storeCount: 850000,
    sentiment: 58, recentNews: [
      { title: 'Mitra Bukalapak tambah fitur pembelian grosir', date: '2026-06-13', impact: 'positive' },
      { title: 'Revenue growth melambat di Q2', date: '2026-06-09', impact: 'negative' },
    ],
  },
];

// ── Demand Analysis Data ─────────────────────────────────────────
export const demandByRegion = [
  { region: 'Jakarta', demand: 45000, growth: 5.2, population: 10.56, penetration: 78 },
  { region: 'Bandung', demand: 28000, growth: 7.8, population: 2.44, penetration: 65 },
  { region: 'Surabaya', demand: 35000, growth: 6.1, population: 2.87, penetration: 72 },
  { region: 'Medan', demand: 22000, growth: 9.3, population: 2.26, penetration: 55 },
  { region: 'Makassar', demand: 18000, growth: 11.2, population: 1.42, penetration: 48 },
  { region: 'Semarang', demand: 20000, growth: 8.5, population: 1.65, penetration: 60 },
  { region: 'Yogyakarta', demand: 15000, growth: 10.1, population: 0.42, penetration: 70 },
  { region: 'Bali', demand: 12000, growth: 14.5, population: 0.88, penetration: 62 },
];

export const demandByCategory = [
  {
    category: 'FMCG', volume: 125000, growth: 6.5, share: 35,
    monthlyTrend: [95000, 98000, 102000, 108000, 115000, 125000],
    topProducts: ['Minyak Goreng', 'Beras', 'Gula', 'Indomie', 'Sabun'],
    seasonality: { peak: ['Ramadan', 'Natal'], low: ['Feb', 'Sep'] },
  },
  {
    category: 'Food & Beverage', volume: 88000, growth: 12.3, share: 25,
    monthlyTrend: [62000, 65000, 70000, 75000, 82000, 88000],
    topProducts: ['Kopi', 'Susu UHT', 'Air Mineral', 'Snack', 'Frozen Food'],
    seasonality: { peak: ['Lebaran', 'Tahun Baru'], low: ['Mar', 'Aug'] },
  },
  {
    category: 'Health & Beauty', volume: 55000, growth: 18.7, share: 15,
    monthlyTrend: [35000, 38000, 42000, 46000, 50000, 55000],
    topProducts: ['Skincare', 'Vitamin', 'Masker', 'Hand Sanitizer', 'Sunscreen'],
    seasonality: { peak: ['Harbolnas', 'Valentine'], low: ['Jun', 'Jul'] },
  },
  {
    category: 'Electronics', volume: 42000, growth: 8.9, share: 12,
    monthlyTrend: [32000, 33000, 35000, 37000, 39000, 42000],
    topProducts: ['Charger', 'Earphone', 'Power Bank', 'Aksesoris HP', 'Smart Watch'],
    seasonality: { peak: ['Harbolnas', 'Back to School'], low: ['Apr', 'May'] },
  },
  {
    category: 'Fashion', volume: 48000, growth: 10.2, share: 13,
    monthlyTrend: [35000, 37000, 39000, 42000, 45000, 48000],
    topProducts: ['Kaos', 'Hijab', 'Sepatu', 'Tas', 'Aksesoris'],
    seasonality: { peak: ['Lebaran', 'Harbolnas'], low: ['Jan', 'Jul'] },
  },
];

// ── Market Trends ────────────────────────────────────────────────
export const marketTrends = [
  {
    id: 1, title: 'Quick Commerce Booming',
    category: 'E-commerce', trendScore: 92, direction: 'up',
    description: 'Pengiriman instant (15-30 menit) demand naik 340% YoY. Astro, Sayurbox, dan pemain baru masuk pasar.',
    impact: 'high', timeframe: '6-12 bulan',
    opportunity: 'Partnership dengan quick commerce platform untuk distribusi warung',
    keywords: ['instant delivery', 'dark store', 'micro fulfillment'],
  },
  {
    id: 2, title: 'Private Label Growth',
    category: 'Retail', trendScore: 85, direction: 'up',
    description: 'Retailer semakin agresif develop private label. Margin lebih tinggi 15-25% dari branded product.',
    impact: 'high', timeframe: '12-24 bulan',
    opportunity: 'Bantu warung develop curated product bundle atau white-label',
    keywords: ['private label', 'white label', 'store brand'],
  },
  {
    id: 3, title: 'Health-Conscious Consumer',
    category: 'Consumer', trendScore: 88, direction: 'up',
    description: 'Produk sehat & organik tumbuh 25% YoY. Segmen middle-up leading, tapi mulai penetrasi mass market.',
    impact: 'medium', timeframe: '12-36 bulan',
    opportunity: 'Stock produk healthy di warung area urban, markup potential 30-50%',
    keywords: ['organic', 'healthy', 'low sugar', 'plant-based'],
  },
  {
    id: 4, title: 'Digital Payment di Warung',
    category: 'Fintech', trendScore: 78, direction: 'up',
    description: 'QRIS adoption di warung naik dari 15% ke 45% dalam 2 tahun. Transaction value meningkat.',
    impact: 'medium', timeframe: '6-18 bulan',
    opportunity: 'Integrasi QRIS untuk transaction tracking dan credit scoring',
    keywords: ['QRIS', 'digital payment', 'cashless', 'fintech'],
  },
  {
    id: 5, title: 'Frozen Food Revolution',
    category: 'F&B', trendScore: 82, direction: 'up',
    description: 'Frozen food category tumbuh 32% YoY. Produk ready-to-cook dan meal kit jadi driver.',
    impact: 'high', timeframe: '6-12 bulan',
    opportunity: 'Warung sebagai last-mile frozen food point dengan freezer subsidy program',
    keywords: ['frozen food', 'meal kit', 'ready to cook'],
  },
  {
    id: 6, title: 'Sustainability Packaging',
    category: 'Manufacturing', trendScore: 65, direction: 'up',
    description: 'Regulasi dan consumer demand push sustainable packaging. Early movers gain brand advantage.',
    impact: 'low', timeframe: '24-36 bulan',
    opportunity: 'Partner dengan eco-packaging supplier untuk differentiation',
    keywords: ['eco packaging', 'sustainable', 'biodegradable'],
  },
];

// ── Opportunity Pipeline ─────────────────────────────────────────
export const opportunities = [
  {
    id: 1, title: 'Frozen Food Distribution Network',
    score: 92, status: 'hot', category: 'F&B',
    revenueEstimate: '500M-1.2B/bulan', entryBarrier: 'medium',
    description: 'Supply frozen food ke warung urban dengan model consignment + freezer lending',
    marketGap: 'Hanya 12% warung urban punya akses frozen food supply yang reliable',
    risk: ['Cold chain cost tinggi', 'Product waste risk', 'Competition from Astro/Segari'],
    feasibility: 85,
  },
  {
    id: 2, title: 'Warung Digital Payment Hub',
    score: 88, status: 'hot', category: 'Fintech',
    revenueEstimate: '200M-500M/bulan', entryBarrier: 'low',
    description: 'Platform agregasi pembayaran digital untuk warung dengan analytics dashboard',
    marketGap: '55% warung belum adopt digital payment karena complexity',
    risk: ['Margin MDR tipis', 'Regulasi BI', 'Existing player (GoPay, OVO)'],
    feasibility: 78,
  },
  {
    id: 3, title: 'Health Product Micro-Distribution',
    score: 85, status: 'warm', category: 'Health',
    revenueEstimate: '300M-800M/bulan', entryBarrier: 'medium',
    description: 'Distribusi vitamin, supplement, basic health product ke warung suburban/rural',
    marketGap: 'Akses health product di tier 2-3 city terbatas, markup apotek 40-60%',
    risk: ['Regulasi BPOM', 'Edukasi market', 'Shelf life management'],
    feasibility: 72,
  },
  {
    id: 4, title: 'B2B Grocery Marketplace',
    score: 80, status: 'warm', category: 'E-commerce',
    revenueEstimate: '1B-3B/bulan', entryBarrier: 'high',
    description: 'Platform pembelian grosir online untuk warung dengan price transparency',
    marketGap: 'Warung masih beli dari distributor tradisional tanpa price comparison',
    risk: ['Capital intensive', 'Logistics complexity', 'Distributor resistance'],
    feasibility: 65,
  },
  {
    id: 5, title: 'Smart Inventory for Warung',
    score: 75, status: 'exploring', category: 'SaaS',
    revenueEstimate: '100M-300M/bulan', entryBarrier: 'low',
    description: 'App inventory management sederhana untuk warung dengan auto-reorder suggestion',
    marketGap: '90%+ warung masih manual tracking, sering stockout atau overstock',
    risk: ['Low willingness to pay', 'User adoption challenge', 'Low-tech users'],
    feasibility: 82,
  },
];

// ── Industry Reports Data ────────────────────────────────────────
export const industryReports = [
  {
    id: 1, title: 'Indonesia FMCG Market Overview 2026',
    sector: 'FMCG', date: '2026-06-15', readTime: '8 min',
    marketSize: 'Rp 850 Triliun', growth: '6.8% CAGR',
    keyFindings: [
      'Market size tumbuh dari 780T (2025) ke 850T (2026)',
      'Private label share naik ke 15% dari 11% tahun lalu',
      'Rural market kontribusi 42% dari total konsumsi',
      'Digital channel tumbuh 28% YoY untuk FMCG',
    ],
    topPlayers: ['Unilever', 'Indofood', 'Wings', 'Mayora', 'Sosro'],
    outlook: 'Positive - driven by population growth & urbanization',
  },
  {
    id: 2, title: 'E-commerce Indonesia H1 2026',
    sector: 'E-commerce', date: '2026-06-10', readTime: '12 min',
    marketSize: 'Rp 620 Triliun', growth: '14.2% CAGR',
    keyFindings: [
      'GMV mencapai 620T, naik dari 543T di H1 2025',
      'Shopee masih dominan (35.1%), Tokopedia (22.8%), Lazada (15.3%)',
      'Live commerce kontribusi 18% dari total GMV',
      'Social commerce (TikTok Shop) tumbuh paling agresif: +85% YoY',
    ],
    topPlayers: ['Shopee', 'Tokopedia', 'Lazada', 'Blibli', 'TikTok Shop'],
    outlook: 'Strong growth - social commerce & live selling driving',
  },
  {
    id: 3, title: 'Food & Beverage Industry Analysis',
    sector: 'F&B', date: '2026-06-08', readTime: '10 min',
    marketSize: 'Rp 1,250 Triliun', growth: '8.5% CAGR',
    keyFindings: [
      'F&B tetap sektor terbesar di industri manufaktur (36% share)',
      'Frozen food & ready-to-eat segment tumbuh 32% YoY',
      'Healthy food segment premium tumbuh 25% YoY',
      'Coffee industry revenue mencapai 95T, tumbuh 18% YoY',
    ],
    topPlayers: ['Indofood', 'Garudafood', 'Mayora', 'Kopi Kenangan', 'Haus!'],
    outlook: 'Very positive - innovation & health trend driving growth',
  },
  {
    id: 4, title: 'Warung Economy & Micro-Retail',
    sector: 'Retail', date: '2026-06-05', readTime: '15 min',
    marketSize: 'Rp 1,800 Triliun', growth: '4.2% CAGR',
    keyFindings: [
      '3.6 juta warung aktif di Indonesia, kontribusi 85% retail tradisional',
      'Rata-rata revenue warung Rp 500K-2M per hari',
      'Digital adoption warung naik ke 45% (dari 15% di 2023)',
      'Warung-tech platform funding mencapai $1.2B kumulatif',
    ],
    topPlayers: ['Mitra Bukalapak', 'Mitra Tokopedia', 'Warung Pintar', 'Ula', 'GudangAda'],
    outlook: 'Massive opportunity - digital transformation accelerating',
  },
];

// ── Macroeconomic Indicators ─────────────────────────────────────
export const macroIndicators = [
  { name: 'Inflasi (YoY)', value: '3.2%', trend: 'stable', impact: 'medium' },
  { name: 'BI Rate', value: '5.75%', trend: 'down', impact: 'positive' },
  { name: 'USD/IDR', value: '15,850', trend: 'stable', impact: 'neutral' },
  { name: 'GDP Growth', value: '5.1%', trend: 'up', impact: 'positive' },
  { name: 'Consumer Confidence', value: '128.5', trend: 'up', impact: 'positive' },
  { name: 'UMR Jakarta', value: 'Rp 5.47M', trend: 'up', impact: 'medium' },
];

// ── Alert & Notifications ────────────────────────────────────────
export const alerts = [
  { id: 1, type: 'price', severity: 'high', title: 'Harga Minyak Goreng naik 5% di Surabaya', time: '2 jam lalu', read: false },
  { id: 2, type: 'competitor', severity: 'medium', title: 'Shopee kurangi subsidi ongkir mulai Juli', time: '5 jam lalu', read: false },
  { id: 3, type: 'trend', severity: 'low', title: 'Frozen food demand spike di area Jabodetabek', time: '1 hari lalu', read: true },
  { id: 4, type: 'opportunity', severity: 'high', title: 'Gap distribusi health product di Kalimantan', time: '1 hari lalu', read: false },
  { id: 5, type: 'macro', severity: 'medium', title: 'BI Rate diprediksi turun 25bps bulan depan', time: '2 hari lalu', read: true },
  { id: 6, type: 'price', severity: 'high', title: 'Harga Beras Premium naik signifikan di Makassar', time: '3 hari lalu', read: true },
];

// ── Dashboard Summary Stats ──────────────────────────────────────
export const dashboardStats = {
  productsTracked: 542,
  regionsMonitored: 12,
  competitorsWatched: 28,
  alertsActive: 14,
  avgPriceChange: '+2.4%',
  topGrowthRegion: 'Bali (+14.5%)',
  hottestTrend: 'Quick Commerce',
  marketSentiment: 72,
};
