# Warung SaaS - Umbrella Architecture

This workspace groups five related apps under a single **ICM Umbrella** so each app keeps its own contract, dependencies, and verification command while sharing security rules at the root.

| App | Role | Stack |
|---|---|---|
| `apps/warung-ecosystem` | Core merchant dashboard + multi-provider AI proxy backend | React 19, Vite 8, Express 4 |
| `apps/ai-vertical` | Rintis AI Vertical Merchant OS (culinary SaaS + PWA) | Node ESM, Express 4 |
| `apps/ai-logistik` | Delivery/logistics map & route analytics | React 19, Vite 8, Leaflet, Recharts |
| `apps/ai-market` | Market intelligence & trend charts | React 19, Vite 8, Chart.js |
| `apps/bi-platform` | Offline-capable BI Platform monorepo | Turborepo, Next.js, TypeScript |

Factory (shared rules, stable across runs): `_shared/security-policy.md`
Tools (verification scripts): `_tools/links.py`
Products (each runnable app): `apps/*`

Status lives on disk: each app's `CONTEXT.md` lists its exact check command. Nothing should be committed while `.env` files or real secrets remain inside the tree.
