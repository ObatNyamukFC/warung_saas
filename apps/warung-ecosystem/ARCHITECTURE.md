# 📐 Warung Ecosystem - Arsitektur & Dokumentasi File

## 🎯 Overview Proyek

**Warung Ecosystem** adalah platform PWA (Progressive Web App) modular untuk manajemen bisnis warung di Indonesia. Proyek ini mengintegrasikan 3 modul utama:

1. **Warung OS** - AI-powered management untuk operasional warung
2. **Market Intelligence** - Analisis pasar dan kompetitor
3. **Logistik** - Supply chain dan manajemen pengiriman

### 🎨 Desain Philosophy (Inspired by GoPay)

Proyek ini mengadopsi prinsip desain modern seperti GoPay:
- **Modular Architecture** - Setiap fitur adalah modul independen
- **Card-Based UI** - Informasi disajikan dalam card yang clean
- **Bottom Navigation** - Navigasi mudah dijangkau (mobile-first)
- **Glassmorphism** - Efek kaca transparan untuk UI modern
- **Dark Theme** - Tema gelap sebagai default
- **Micro-interactions** - Animasi halus untuk UX yang smooth

---

## 📁 Struktur File & Kegunaan

### 🏗️ Root Level Files

#### `package.json`
**Kegunaan:** Manifest frontend - dependencies React 19, Vite, routing, charts
- **React 19.2.6** - Framework UI terbaru
- **React Router DOM** - Routing antar modul
- **Recharts & Chart.js** - Visualisasi data
- **Lucide React** - Icon library modern
- **IDB** - IndexedDB untuk offline storage

**Cocok untuk GoPay karena:**
- PWA support untuk install di HP
- Offline-first architecture
- Modern UI components

#### `vite.config.js`
**Kegunaan:** Konfigurasi build tool Vite
- Port frontend: **5170** (tidak bentrok dengan backend)
- Hot Module Replacement (HMR) untuk development cepat
- React plugin untuk JSX support

#### `index.html`
**Kegunaan:** Entry point HTML aplikasi
- PWA manifest link
- Meta tags untuk mobile optimization
- Theme color untuk status bar HP
- Service Worker registration

**Desain GoPay-style:**
- `theme-color: #0a0e1a` - Dark theme
- Viewport optimized untuk mobile
- PWA-ready untuk install

---

### 🎨 Frontend Structure (`/src`)

#### `main.jsx`
**Kegunaan:** Entry point React application
- Mount React ke DOM
- Setup BrowserRouter untuk routing
- Register Service Worker untuk PWA
- Initialize sync service untuk offline mode

**Key Features:**
```javascript
// PWA Service Worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js')
}

// Background sync untuk offline mutations
initSyncService();
```

#### `App.jsx`
**Kegunaan:** Root component dengan routing logic
- **Module Switcher** - Navigasi antar modul (seperti bottom nav GoPay)
- **AI Chat** - Floating chat button (seperti CS GoPay)
- **Offline Indicator** - Status koneksi
- **Route Management** - `/market`, `/logistik`, `/warung`

**Arsitektur Modular:**
```javascript
<Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/market" element={<MarketModule />} />
  <Route path="/logistik/*" element={<LogistikModule />} />
  <Route path="/warung/*" element={<WarungModule />} />
</Routes>
```

**Desain GoPay-style:**
- Floating action button untuk AI Chat
- Module switcher seperti tab navigation
- Smooth transitions antar halaman

#### `App.css` & `index.css`
**Kegunaan:** Global styling dengan CSS variables
- **Dark theme** - Background gelap seperti GoPay
- **Glassmorphism** - Card dengan efek kaca
- **Gradient accents** - Warna gradient untuk CTA
- **Responsive grid** - Layout adaptif mobile/desktop

**CSS Variables (GoPay-inspired):**
```css
--bg-primary: #0a0e1a;      /* Dark background */
--bg-glass: rgba(255,255,255,0.05); /* Glass effect */
--accent: #6366f1;          /* Primary blue */
--purple: #8b5cf6;          /* Secondary purple */
--border: rgba(255,255,255,0.08); /* Subtle borders */
```

---

### 🏪 Warung OS Module (`/src/modules/warung`)

#### **Components**

##### `Header.jsx`
**Kegunaan:** Header component reusable
- Title & subtitle display
- Breadcrumb navigation
- Action buttons area

**Desain:** Clean header dengan glassmorphism effect

##### `Sidebar.jsx`
**Kegunaan:** Navigation sidebar untuk Warung OS
- 7 menu items dengan icons
- Active state highlighting
- Smooth hover effects

**Menu Structure:**
```javascript
[
  { icon: '🏠', label: 'Dashboard', path: '/warung' },
  { icon: '💬', label: 'AI Chat', path: '/warung/chat' },
  { icon: '💰', label: 'Kalkulasi HPP', path: '/warung/recipe' },
  { icon: '📊', label: 'Konsultasi Bisnis', path: '/warung/business' },
  { icon: '📋', label: 'Generate SOP', path: '/warung/sop' },
  { icon: '📸', label: 'Scan Struk', path: '/warung/receipt' },
  { icon: '🎯', label: 'Smart Strategy', path: '/warung/strategy' }
]
```

#### **Pages**

##### `Dashboard.jsx`
**Kegunaan:** Landing page Warung OS
- **Stats Grid** - 4 KPI cards (seperti saldo GoPay)
- **Feature Cards** - 6 fitur utama dalam grid
- **Welcome Card** - Onboarding message
- **Tips Section** - Panduan penggunaan

**GoPay-style Elements:**
- Card-based layout
- Icon-first design
- Quick action buttons
- Gradient CTAs

##### `ChatPage.jsx`
**Kegunaan:** AI Chat interface dengan mode selector
- **Mode Selector** - 5 mode chat (general, HPP, bisnis, SOP, strategy)
- **Message History** - Bubble chat user/assistant
- **Real-time Typing** - Animated typing indicator
- **Auto-scroll** - Scroll ke pesan terbaru

**Features:**
```javascript
// Chat modes
const modes = [
  'general',           // Chat umum
  'recipe-costing',    // Kalkulasi HPP
  'business-advice',   // Konsultasi bisnis
  'sop-generation',    // Generate SOP
  'smart-strategy'     // 5 Whys analysis
];
```

**API Integration:**
```javascript
POST /api/warung/chat
Body: { message, mode, context }
Response: { success, response, timestamp }
```

##### `RecipePage.jsx`
**Kegunaan:** Kalkulasi HPP (Harga Pokok Penjualan) & Margin
- **Form Input** - Nama menu, harga jual, target porsi, bahan
- **AI Analysis** - Analisis margin & rekomendasi
- **Result Display** - Terminal-style output
- **Tips Section** - Panduan HPP

**Business Logic:**
```javascript
// Input
productName: "Nasi Goreng Spesial"
sellPrice: 25000
targetPorsi: 50
rawReceipt: "Beras 5kg - Rp 65.000\nAyam 2kg - Rp 70.000"

// AI Output
- HPP per porsi
- Margin kotor (%)
- Titik kebocoran modal
- Rekomendasi tindakan
```

##### `BusinessPage.jsx`
**Kegunaan:** Konsultasi bisnis harian
- **Story Input** - Cerita operasional harian
- **AI Consultant** - Analisis masalah & solusi
- **Prioritas** - Tindakan hari ini, risiko, langkah besok

**Use Case:**
```
Input: "Hari ini omzet turun 30%, banyak customer komplain nasi keras"
Output: 
- Analisis akar masalah
- Prioritas tindakan hari ini
- Risiko jika tidak ditangani
- Langkah besok pagi
```

##### `SOPPage.jsx`
**Kegunaan:** Generate SOP (Standard Operating Procedure)
- **Description Input** - Deskripsi proses kerja
- **AI Generator** - Buat SOP terstruktur
- **WhatsApp-ready** - Format siap kirim ke grup karyawan

**Output Format:**
```
SOP: Prosedur Buka Warung Pagi
1. Cek kebersihan area (5 menit)
2. Nyalakan kompor & panaskan minyak (10 menit)
3. Siapkan bahan segar (15 menit)
...
```

##### `ReceiptPage.jsx`
**Kegunaan:** OCR (Optical Character Recognition) struk belanja
- **Image Upload** - Upload foto struk
- **Preview** - Tampilkan gambar yang diupload
- **AI Extraction** - Ekstrak data dari gambar
- **Structured Output** - JSON data terstruktur

**Technology:**
- Gemini Vision API untuk OCR
- Base64 image encoding
- Support JPEG, PNG, WEBP

**Output:**
```json
{
  "items": [
    { "name": "Beras 5kg", "price": 65000 },
    { "name": "Ayam 2kg", "price": 70000 }
  ],
  "total": 135000,
  "date": "2024-01-15"
}
```

##### `StrategyPage.jsx`
**Kegunaan:** Smart Strategy dengan 5 Whys + Poka-Yoke
- **Problem Input** - Masalah bisnis yang dihadapi
- **5 Whys Analysis** - Analisis akar masalah
- **Poka-Yoke** - Solusi anti-error
- **Action Plan** - Langkah implementasi

**Methodology:**
```
Problem: "Sering salah hitung kembalian"

5 Whys:
1. Why? Kasir terburu-buru
2. Why? Antrian panjang
3. Why? Hanya 1 kasir
4. Why? Budget terbatas
5. Why? Margin tipis

Poka-Yoke:
- Gunakan kalkulator
- Buat tabel kembalian
- Training kasir
```

---

### 📊 Market Intelligence Module (`/src/modules/market`)

**Kegunaan:** Analisis pasar & kompetitor untuk warung

#### Components
- `Header.jsx` - Header dengan breadcrumb
- `Sidebar.jsx` - Navigation menu

#### Pages
- `DashboardPage.jsx` - Overview market intelligence
- `PricePage.jsx` - Analisis harga kompetitor
- `DemandPage.jsx` - Prediksi demand produk
- `CompetitorsPage.jsx` - Monitoring kompetitor
- `TrendsPage.jsx` - Trend pasar & musiman
- `OpportunitiesPage.jsx` - Peluang bisnis baru
- `ReportsPage.jsx` - Laporan & export data
- `AlertsPage.jsx` - Notifikasi perubahan pasar

#### Data
- `marketData.js` - Mock data untuk demo

**Features:**
- Chart.js untuk visualisasi
- Real-time price monitoring
- Competitor analysis
- Demand forecasting

---

### 🚛 Logistik Module (`/src/modules/logistik`)

**Kegunaan:** Supply chain & delivery management

#### Components
- `Header.jsx` - Header component
- `Sidebar.jsx` - Navigation sidebar

#### Pages
- `Dashboard.jsx` - KPI & overview logistik
- `Orders.jsx` - Manajemen pesanan
- `Routing.jsx` - Optimasi rute pengiriman
- `Inventory.jsx` - Stok & warehouse
- `Vehicles.jsx` - Manajemen kendaraan
- `Drivers.jsx` - Manajemen driver
- `Costs.jsx` - Analisis biaya operasional
- `Forecast.jsx` - Prediksi demand
- `Reports.jsx` - Laporan logistik

#### Data
- `mockData.js` - Sample data

#### Utils
- `helpers.js` - Format currency, date, status

**Features:**
- Recharts untuk visualisasi
- Route optimization
- Real-time tracking
- Cost analysis

---

### 🔗 Shared Components (`/src/shared`)

#### `AIChat.jsx`
**Kegunaan:** Floating AI chat button (seperti CS GoPay)
- **Floating Button** - Tombol chat melayang
- **Chat Window** - Popup chat interface
- **Module Context** - Chat sesuai modul aktif
- **Offline Storage** - Simpan history di IndexedDB

**API:**
```javascript
POST /api/ai/chat
Body: { messages, module }
Response: { reply }
```

**Powered by:** DeepSeek AI

#### `ModuleSwitcher.jsx`
**Kegunaan:** Navigation antar modul (seperti bottom nav GoPay)
- **3 Modules** - Home, Market, Logistik
- **Active State** - Highlight modul aktif
- **Icon + Label** - Visual navigation

**Design:**
```
🏪 Home  |  📊 Market  |  🚛 Logistik
```

#### `OfflineIndicator.jsx`
**Kegunaan:** Status koneksi internet
- **Online/Offline Detection** - Monitor network status
- **Visual Indicator** - Banner notifikasi
- **Auto-hide** - Hilang saat online

---

### 💾 Shared Services (`/src/shared/services`)

#### `db.js`
**Kegunaan:** IndexedDB wrapper untuk offline storage
- **Conversation History** - Simpan chat history
- **Pending Mutations** - Queue untuk sync
- **Offline-first** - Data tetap tersedia offline

**Functions:**
```javascript
saveMessage(module, role, content)
getConversationHistory(module)
savePendingMutation(path, method, data)
getPendingMutations()
markMutationSynced(id)
```

#### `syncService.js`
**Kegunaan:** Background sync untuk offline mutations
- **Auto Flush** - Sync otomatis saat online
- **Retry Logic** - Retry failed requests
- **Periodic Sync** - Sync setiap 30 detik

**Flow:**
```
1. User action offline → Save to IndexedDB
2. Network online → Flush queue to backend
3. Success → Mark as synced
4. Failed → Retry next cycle
```

---

### 🔧 Shared Hooks (`/src/shared/hooks`)

#### `useOffline.js`
**Kegunaan:** React hook untuk detect offline status
```javascript
const isOffline = useOffline();
// Returns: true/false
```

#### `useIndexedDB.js`
**Kegunaan:** React hook untuk IndexedDB operations
```javascript
const { save, get, remove } = useIndexedDB('storeName');
```

---

## 🖥️ Backend Structure (`/backend`)

### `server.js`
**Kegunaan:** Express.js server - API gateway
- **Port:** 3001 (tidak bentrok dengan frontend 5170)
- **CORS:** Allow frontend access
- **JSON Limit:** 10MB untuk image upload
- **Routes:** Market, Logistik, AI, Warung

**Endpoints:**
```
GET  /health                 - Health check
POST /api/market/*          - Market intelligence
POST /api/logistik/*        - Logistik operations
POST /api/ai/chat           - DeepSeek AI chat
POST /api/warung/*          - Warung OS features
```

### `package.json`
**Kegunaan:** Backend dependencies
- **Express** - Web framework
- **CORS** - Cross-origin support
- **Dotenv** - Environment variables

**Scripts:**
```bash
npm start      # Production
npm run dev    # Development with --watch
```

---

### 🤖 Warung Routes (`/backend/routes/warung.js`)

**Kegunaan:** API endpoints untuk Warung OS

#### Endpoints:

##### `POST /api/warung/chat`
**Kegunaan:** Unified chat handler
```javascript
Body: { message, mode, context }
Response: { success, response, mode, timestamp }
```

##### `POST /api/warung/recipe-costing`
**Kegunaan:** Analisis HPP & margin
```javascript
Body: { productName, sellPrice, targetPorsi, rawReceipt }
Response: { success, response, timestamp }
```

##### `POST /api/warung/business-advice`
**Kegunaan:** Konsultasi bisnis harian
```javascript
Body: { dailyStory }
Response: { success, response, timestamp }
```

##### `POST /api/warung/generate-sop`
**Kegunaan:** Generate SOP otomatis
```javascript
Body: { sopDesc }
Response: { success, response, timestamp }
```

##### `POST /api/warung/smart-strategy`
**Kegunaan:** 5 Whys + Poka-Yoke analysis
```javascript
Body: { userInput, userMetadata }
Response: { success, response, timestamp }
```

##### `POST /api/warung/extract-receipt`
**Kegunaan:** OCR struk belanja
```javascript
Body: { imageBase64, mimeType }
Response: { success, response, timestamp }
```

##### `GET /api/warung/health`
**Kegunaan:** Health check endpoint
```javascript
Response: { success, service, status, timestamp }
```

---

### 🧠 Warung Service (`/backend/services/warungService.js`)

**Kegunaan:** Business logic & AI integration

#### Functions:

##### `processRecipeCosting(productName, sellPrice, targetPorsi, rawReceipt)`
**Kegunaan:** Hitung HPP & margin resep
- Validasi input required
- Build prompt untuk Gemini AI
- System prompt: Akuntan ahli RintisAI
- Return: HPP, margin, rekomendasi

##### `processBusinessAdvice(dailyStory)`
**Kegunaan:** Analisis bisnis taktis
- System prompt: Konsultan operasional senior
- Temukan kebocoran modal
- Return: Prioritas, risiko, langkah besok

##### `processSopGeneration(sopDesc)`
**Kegunaan:** Generate SOP terstruktur
- System prompt: Spesialis HRD
- Anti-kecurangan design
- Return: SOP siap pakai

##### `processSmartStrategy(userInput, userMetadata)`
**Kegunaan:** 5 Whys + Poka-Yoke analysis
- System prompt: Lean Six Sigma expert
- Root cause analysis
- Return: 5 Whys, Poka-Yoke, action plan

##### `processReceiptExtraction(base64Data, mimeType)`
**Kegunaan:** OCR struk dengan Gemini Vision
- Support: JPEG, PNG, WEBP
- Extract: Items, prices, total, date
- Return: Structured JSON

##### `processChatMessage(message, mode, context)`
**Kegunaan:** Unified chat handler
- Route ke function sesuai mode
- Context-aware responses
- Return: AI response

---

### 🔑 Gemini Config (`/backend/config/gemini.js`)

**Kegunaan:** Gemini AI API integration

#### Functions:

##### `callGeminiWithRetry(payload, maxRetries = 3)`
**Kegunaan:** Call Gemini API dengan retry logic
- **Retry Strategy:** Exponential backoff
- **Error Handling:** Rate limit, network errors
- **Timeout:** 30 seconds
- **Model:** gemini-2.0-flash-exp

**Flow:**
```
1. Try API call
2. If rate limit → Wait & retry
3. If network error → Retry
4. If max retries → Throw error
5. Success → Return response
```

##### `callGeminiVision(base64Image, mimeType, prompt)`
**Kegunaan:** Call Gemini Vision API untuk OCR
- **Input:** Base64 image + prompt
- **Model:** gemini-2.0-flash-exp
- **Output:** Extracted text/data

**Supported Formats:**
- image/jpeg
- image/png
- image/webp

---

### 🌐 Environment Variables (`/backend/.env`)

**Kegunaan:** Configuration & API keys

```env
PORT=3001
FRONTEND_URL=http://localhost:5170

# AI APIs
DEEPSEEK_API_KEY=your_deepseek_key    # For general AI chat
GEMINI_API_KEY=your_gemini_key        # For Warung OS features
```

**Security:**
- `.env` di `.gitignore`
- Never commit API keys
- Use environment-specific configs

---

## 🎨 PWA Features (`/public`)

### `manifest.json`
**Kegunaan:** PWA manifest untuk install
```json
{
  "name": "Warung Ecosystem",
  "short_name": "WarungOS",
  "display": "standalone",
  "theme_color": "#6366f1",
  "background_color": "#0a0e1a"
}
```

**Features:**
- Install ke home screen
- Standalone mode (fullscreen)
- Custom splash screen
- Theme color untuk status bar

### `sw.js`
**Kegunaan:** Service Worker untuk offline support
- **Cache Strategy:** Cache-first untuk assets
- **Network-first:** Untuk API calls
- **Background Sync:** Queue offline mutations
- **Push Notifications:** (Future feature)

**Cache Strategy:**
```javascript
// Static assets → Cache-first
/assets/* → Cache

// API calls → Network-first with fallback
/api/* → Network → Cache

// Images → Cache with update
/images/* → Cache → Update
```

### `icons.svg`
**Kegunaan:** SVG sprite untuk icons
- Single file untuk semua icons
- Reduce HTTP requests
- Scalable vector graphics

---

## 🔄 Data Flow Architecture

### Frontend → Backend Flow

```
1. User Action (Click button)
   ↓
2. React Component (Handle event)
   ↓
3. API Call (fetch to backend)
   ↓
4. Backend Route (Express router)
   ↓
5. Service Layer (Business logic)
   ↓
6. AI API (Gemini/DeepSeek)
   ↓
7. Response (JSON data)
   ↓
8. React State Update
   ↓
9. UI Re-render
```

### Offline Flow

```
1. User Action (Offline)
   ↓
2. Save to IndexedDB (Pending mutation)
   ↓
3. Show optimistic UI
   ↓
4. Network Online
   ↓
5. Sync Service Flush
   ↓
6. API Call to Backend
   ↓
7. Mark as Synced
   ↓
8. Update UI
```

---

## 🎯 Kenapa Cocok untuk Desain GoPay?

### 1. **Modular Architecture**
- Setiap fitur adalah modul independen
- Easy to add/remove features
- Scalable untuk growth

### 2. **Mobile-First Design**
- PWA untuk install di HP
- Touch-optimized UI
- Responsive layout

### 3. **Card-Based UI**
- Information hierarchy jelas
- Easy to scan
- Modern & clean

### 4. **Dark Theme**
- Reduce eye strain
- Premium look
- Battery efficient (OLED)

### 5. **Glassmorphism**
- Modern aesthetic
- Depth & layering
- Subtle transparency

### 6. **Micro-interactions**
- Smooth animations
- Feedback on actions
- Delightful UX

### 7. **Offline-First**
- Work without internet
- Background sync
- Reliable experience

### 8. **AI Integration**
- Smart features
- Personalized experience
- Automation

---

## 🚀 Cara Menjalankan

### Backend
```bash
cd warung-ecosystem/backend
npm install
npm start
# Server running at http://localhost:3001
```

### Frontend
```bash
cd warung-ecosystem
npm install
npm run dev
# App running at http://localhost:5170
```

### Environment Setup
```bash
# Create .env file in /backend
PORT=3001
FRONTEND_URL=http://localhost:5170
DEEPSEEK_API_KEY=your_key_here
GEMINI_API_KEY=your_key_here
```

---

## 📱 Perbedaan dengan GoPay

### Yang Sama:
✅ Modular architecture
✅ Card-based UI
✅ Dark theme
✅ Glassmorphism
✅ Mobile-first
✅ PWA support
✅ Smooth animations

### Yang Beda:
❌ Tidak ada payment gateway
❌ Tidak ada e-wallet
❌ Tidak ada QR code scanner
❌ Fokus ke warung management, bukan fintech
❌ AI-powered features (GoPay tidak punya)
❌ Offline-first architecture lebih kuat

---

## 🎨 Design System

### Colors
```css
Primary: #6366f1 (Indigo)
Secondary: #8b5cf6 (Purple)
Success: #10b981 (Green)
Warning: #f59e0b (Orange)
Danger: #ef4444 (Red)
Info: #3b82f6 (Blue)
```

### Typography
```css
Font: Inter (Sans-serif)
Heading: 700-800 weight
Body: 400-500 weight
Small: 11-13px
Regular: 14-16px
Large: 18-24px
```

### Spacing
```css
xs: 4px
sm: 8px
md: 16px
lg: 24px
xl: 32px
2xl: 48px
```

### Border Radius
```css
sm: 8px
md: 12px
lg: 16px
xl: 24px
full: 9999px
```

---

## 🔐 Security Considerations

1. **API Keys** - Never commit to git
2. **CORS** - Restrict to frontend URL only
3. **Input Validation** - Validate all user inputs
4. **Rate Limiting** - Prevent API abuse
5. **HTTPS** - Use SSL in production
6. **CSP** - Content Security Policy headers
7. **XSS Protection** - Sanitize user inputs

---

## 📈 Future Enhancements

### Phase 1 (Current)
✅ Warung OS integration
✅ Market Intelligence
✅ Logistik Management
✅ AI Chat
✅ PWA Support

### Phase 2 (Next)
🔲 Payment Integration
🔲 QR Code Scanner
🔲 Push Notifications
🔲 Real-time Collaboration
🔲 Analytics Dashboard

### Phase 3 (Future)
🔲 Mobile Apps (React Native)
🔲 Multi-tenant Support
🔲 Advanced AI Features
🔲 Blockchain Integration
🔲 IoT Device Support

---

## 📚 Tech Stack Summary

### Frontend
- React 19.2.6
- React Router DOM 7.18.0
- Vite 8.0.12
- Chart.js 4.5.1
- Recharts 3.8.1
- Lucide React 1.21.0
- IDB 8.0.3

### Backend
- Node.js
- Express 4.21.2
- CORS 2.8.5
- Dotenv 16.5.0

### AI Services
- Google Gemini 2.0 Flash
- DeepSeek AI

### Storage
- IndexedDB (Client-side)
- Service Worker Cache

### Build Tools
- Vite (Frontend)
- ESLint (Linting)

---

## 🎓 Learning Resources

### React
- [React Docs](https://react.dev)
- [React Router](https://reactrouter.com)

### PWA
- [PWA Guide](https://web.dev/progressive-web-apps/)
- [Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)

### AI Integration
- [Gemini API](https://ai.google.dev)
- [DeepSeek Docs](https://platform.deepseek.com)

### Design
- [Glassmorphism](https://glassmorphism.com)
- [Dark Mode Design](https://material.io/design/color/dark-theme.html)

---

## 👥 Contributors

Made with ❤️ by Bob AI Assistant

---

## 📄 License

MIT License - Free to use and modify

---

**Last Updated:** 2024-01-15
**Version:** 1.0.0
**Status:** Production Ready ✅