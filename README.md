# Warung SaaS

Ekosistem aplikasi **Warung SaaS** yang telah dirapikan dalam satu struktur monorepo/umbrella terstandarisasi (ICM) dan dibersihkan dari file rahasia (`.env`, API key, token) serta artifact berat (`node_modules`, `dist`, model lokal).

## Struktur Proyek

```
.
├─ AGENTS.md                  # Peta navigasi & routing tugas
├─ CONTEXT.md                 # Ringkasan arsitektur umbrella
├─ _shared/
│  └─ security-policy.md      # Aturan keamanan & setup .env lokal
├─ _tools/
│  └─ links.py                # Validasi tautan internal dokumentasi
└─ apps/
   ├─ warung-ecosystem/       # Dashboard Warung Ecosystem (React/Vite) + Backend AI Proxy (Express)
   ├─ ai-vertical/            # Rintis AI Vertical Merchant OS (Express + PWA)
   ├─ ai-logistik/            # Aplikasi AI Logistik (React/Vite + Leaflet)
   ├─ ai-market/              # Aplikasi AI Market (React/Vite + Chart.js)
   └─ bi-platform/            # Offline-capable Business Intelligence Platform (Turborepo)
```

## Setup Environment Lokal

Semua file `.env` asli **tidak** disimpan di repository ini. Untuk menjalankan secara lokal:

1. Salin `.env.example` menjadi `.env` pada masing-masing app yang membutuhkannya:
   - `apps/warung-ecosystem/backend/.env.example` -> `.env`
   - `apps/ai-vertical/.env.example` -> `.env`
   - `apps/bi-platform/apps/web/.env.example` -> `.env`
2. Isi nilai API key milikmu sendiri secara lokal (jangan pernah commit `.env`).
3. Lihat panduan lengkap di [`_shared/security-policy.md`](_shared/security-policy.md).

## Verifikasi Cepat

```bash
# Link checker dokumentasi
python -I _tools/links.py

# AI Vertical (Node syntax check)
cd apps/ai-vertical && npm run check

# Warung Ecosystem / AI Logistik / AI Market
cd apps/warung-ecosystem && npm run build && npm run lint
cd apps/ai-logistik && npm run build && npm run lint
cd apps/ai-market && npm run build && npm run lint
```

## Lisensi

Lihat masing-masing sub-proyek untuk detail konfigurasi dan lisensi.
