# 🏗️ RintisAI Modular Architecture v2.0

## 📋 Daftar Isi
- [Gambaran Umum](#gambaran-umum)
- [Struktur Folder](#struktur-folder)
- [Lapisan Keamanan](#lapisan-keamanan)
- [Modul-Modul Utama](#modul-modul-utama)
- [Migrasi dari Versi Lama](#migrasi-dari-versi-lama)
- [Best Practices](#best-practices)

---

## 🎯 Gambaran Umum

RintisAI v2.0 menggunakan **Modular Architecture (Arsitektur Berbasis Fitur)** yang memisahkan kode berdasarkan domain bisnis, bukan berdasarkan jenis file. Ini membuat aplikasi lebih mudah di-maintain, di-scale, dan di-test.

### Keuntungan Arsitektur Modular:
✅ **Separation of Concerns** - Setiap modul bertanggung jawab atas fiturnya sendiri  
✅ **Scalability** - Mudah menambah fitur baru tanpa merusak yang lama  
✅ **Maintainability** - Mudah menemukan dan memperbaiki bug  
✅ **Security** - Middleware keamanan berlapis di setiap layer  
✅ **Testability** - Setiap modul dapat di-test secara independen  

---

## 📁 Struktur Folder

```
rintisai-backend/
├── src/                          # Source code utama (NEW)
│   ├── config/                   # Konfigurasi terpusat
│   │   ├── env.js               # Environment variables
│   │   ├── gemini.js            # Gemini AI configuration
│   │   └── database.js          # Database configuration
│   │
│   ├── middlewares/              # Security & validation middlewares
│   │   ├── auth.middleware.js   # JWT authentication
│   │   ├── payment.middleware.js # Midtrans signature validation
│   │   └── guard.middleware.js  # Anti-prompt injection
│   │
│   ├── modules/                  # Feature-based modules
│   │   ├── chat/                # MODUL CHAT & AI
│   │   │   ├── chat.service.js  # Business logic (AI processing)
│   │   │   ├── vision.service.js # Image processing logic
│   │   │   ├── chat.controller.js # HTTP request handlers
│   │   │   └── chat.routes.js   # Route definitions
│   │   │
│   │   ├── subscription/        # MODUL LANGGANAN
│   │   │   ├── sub.service.js   # License management logic
│   │   │   ├── sub.controller.js # Payment handlers
│   │   │   └── sub.routes.js    # Subscription routes
│   │   │
│   │   └── user/                # MODUL USER (Placeholder)
│   │       ├── user.service.js  # User profile logic
│   │       ├── user.controller.js # User handlers
│   │       └── user.routes.js   # User routes
│   │
│   └── app.js                   # Main application setup
│
├── utils/                        # Utility functions
│   ├── http.js                  # HTTP helpers
│   └── logger.js                # Logging utilities
│
├── schedulers/                   # Background jobs
│   └── licenseAuditScheduler.js # License expiry checker
│
├── data/                         # JSON database storage
│   └── license-db.json          # License data
│
├── public/                       # Frontend assets
│   ├── index.html
│   ├── js/
│   └── css/
│
├── server.js                     # Entry point
├── .env                          # Environment variables (SECRET!)
└── package.json
```

---

## 🔒 Lapisan Keamanan

### 1. Anti-Injection Guard (`guard.middleware.js`)
**Melindungi AI dari Prompt Injection**

```javascript
// Contoh penggunaan
router.post('/chat', antiInjectionGuard, chatHandler);
```

**Cara Kerja:**
- Mendeteksi pola berbahaya: "ignore instructions", "system prompt", dll
- Memblokir request sebelum sampai ke AI
- Mencatat aktivitas mencurigakan

### 2. Payment Validation (`payment.middleware.js`)
**Melindungi dari Pembayaran Palsu**

```javascript
// Contoh penggunaan
router.post('/midtrans-callback', validateMidtransWebhook, handleWebhook);
```

**Cara Kerja:**
- Verifikasi signature key dari Midtrans
- Menggunakan SHA512 hash validation
- Menolak request dengan signature tidak valid

### 3. Authentication (`auth.middleware.js`)
**Melindungi Endpoint Privat (Future)**

```javascript
// Contoh penggunaan
router.get('/profile', authenticateUser, getProfile);
```

**Cara Kerja:**
- Validasi JWT token dari header
- Attach user data ke request object
- Support optional authentication

---

## 🧩 Modul-Modul Utama

### 1️⃣ Chat Module (`src/modules/chat/`)

**Tanggung Jawab:**
- AI chat processing (Gemini API)
- Image recognition (receipt extraction)
- Voice note processing
- Business advice & SOP generation

**Endpoints:**
```
POST /api/chat/chat-handler          # Unified chat interface
POST /api/chat/recipe-costing        # HPP calculation
POST /api/chat/business-advice       # Business consulting
POST /api/chat/generate-sop          # SOP generation
POST /api/chat/extract-receipt       # Single receipt OCR
POST /api/chat/extract-receipt-bulk  # Multiple receipts OCR
POST /api/chat/smart-strategy        # 5 Whys + Poka-Yoke
```

**Security:**
- ✅ Anti-injection guard pada semua text input
- ✅ Rate limiting (via Gemini API)
- ✅ Input sanitization

---

### 2️⃣ Subscription Module (`src/modules/subscription/`)

**Tanggung Jawab:**
- License activation & management
- Payment webhook processing (Midtrans)
- License expiry tracking
- Reminder notifications

**Endpoints:**
```
POST /api/subscriptions/midtrans-callback  # Midtrans webhook
GET  /api/subscriptions/                   # List all licenses
POST /api/subscriptions/audit-expiry       # Manual audit
POST /api/subscriptions/simulate-payment   # Testing endpoint
```

**Security:**
- ✅ Midtrans signature validation
- ✅ Webhook replay attack prevention
- ✅ Secure license activation flow

---

### 3️⃣ User Module (`src/modules/user/`)

**Tanggung Jawab:**
- User profile management (placeholder)
- Business settings (placeholder)
- Future: Authentication & authorization

**Endpoints:**
```
GET  /api/users/profile              # Get user profile
PUT  /api/users/profile              # Update profile
GET  /api/users/business-settings    # Get business settings
```

**Security:**
- ✅ Optional authentication (ready for JWT)
- ✅ User data isolation (future: RLS)

---

## 🔄 Migrasi dari Versi Lama

### Backward Compatibility

Aplikasi masih mendukung endpoint lama untuk backward compatibility:

```javascript
// OLD (masih berfungsi)
POST /api/ai/recipe-costing

// NEW (recommended)
POST /api/chat/recipe-costing
```

### Mapping Endpoint Lama → Baru

| Endpoint Lama | Endpoint Baru | Status |
|---------------|---------------|--------|
| `/api/ai/*` | `/api/chat/*` | ✅ Redirect otomatis |
| `/api/licenses/*` | `/api/subscriptions/*` | ✅ Redirect otomatis |
| `/api/webhooks/midtrans-callback` | `/api/subscriptions/midtrans-callback` | ✅ Redirect otomatis |

---

## 📚 Best Practices

### 1. Menambah Fitur Baru

**❌ JANGAN:**
```javascript
// Menambah logic di controller
export async function newFeature(req, res) {
  const result = await fetch('https://api.example.com');
  // ... 100 baris logic di sini
  res.json(result);
}
```

**✅ LAKUKAN:**
```javascript
// 1. Buat service di module yang sesuai
// src/modules/chat/chat.service.js
export async function processNewFeature(input) {
  // Business logic di sini
  return result;
}

// 2. Buat controller yang memanggil service
// src/modules/chat/chat.controller.js
export async function newFeature(req, res) {
  const result = await processNewFeature(req.body.input);
  sendSuccess(res, result);
}

// 3. Tambahkan route dengan middleware
// src/modules/chat/chat.routes.js
router.post('/new-feature', antiInjectionGuard, asyncHandler(newFeature));
```

### 2. Menambah Middleware Keamanan

```javascript
// src/middlewares/custom.middleware.js
export function customSecurityCheck(req, res, next) {
  // Validasi custom
  if (!isValid(req.body)) {
    return res.status(400).json({ error: 'Invalid input' });
  }
  next();
}

// Gunakan di route
router.post('/endpoint', customSecurityCheck, handler);
```

### 3. Error Handling

```javascript
// Selalu gunakan try-catch di controller
export async function myHandler(req, res) {
  try {
    const result = await myService(req.body);
    sendSuccess(res, result);
  } catch (error) {
    logger.error('My handler error', error);
    sendError(res, 500, error.message);
  }
}
```

---

## 🚀 Menjalankan Aplikasi

```bash
# Development
npm run dev

# Production
npm start

# Health check
curl http://localhost:3000/api/health
```

**Expected Response:**
```json
{
  "success": true,
  "service": "RintisAI Modular SaaS MVP",
  "status": "online",
  "architecture": "modular",
  "version": "2.0.0",
  "timestamp": "2026-06-17T15:00:00.000Z"
}
```

---

## 🔮 Roadmap

### Phase 1: ✅ Completed
- [x] Modular architecture implementation
- [x] Security middlewares (anti-injection, payment validation)
- [x] Feature-based folder structure
- [x] Backward compatibility

### Phase 2: 🚧 In Progress
- [ ] Supabase integration (replace JSON storage)
- [ ] JWT authentication implementation
- [ ] Row Level Security (RLS) setup
- [ ] User registration & login

### Phase 3: 📋 Planned
- [ ] WhatsApp integration (Fonnte)
- [ ] Real-time notifications
- [ ] Analytics dashboard
- [ ] Multi-tenant support

---

## 📞 Support

Jika ada pertanyaan tentang arsitektur ini:
1. Baca dokumentasi ini terlebih dahulu
2. Check `MULTI-PHOTO-QUEUE-GUIDE.md` untuk fitur spesifik
3. Lihat kode di `src/modules/` untuk contoh implementasi

---

**Made with ❤️ by Bob - Production-Ready Modular Architecture**