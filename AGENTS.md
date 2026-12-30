# Warung SaaS Workspace

Unified, secret-free ICM Umbrella workspace for the Warung SaaS ecosystem: merchant OS, AI tools, logistics, market analytics, and offline-first BI platform.

## Where things live

| Folder | What it holds |
|---|---|
| `apps/warung-ecosystem/` | Main Warung Ecosystem frontend (React/Vite) and AI proxy backend (Express) |
| `apps/ai-vertical/` | Rintis AI Vertical Merchant OS (Express + PWA) |
| `apps/ai-logistik/` | AI Logistik web app (React/Vite/Leaflet) |
| `apps/ai-market/` | AI Market analytics web app (React/Vite/Chart.js) |
| `apps/bi-platform/` | Offline-capable Business Intelligence Platform (Turborepo) |
| `_shared/` | Shared factory rules, including [security-policy.md](_shared/security-policy.md) |
| `_tools/` | Workspace utility scripts (`links.py`) |

## Route by task

| Task | Go to | Check |
|---|---|---|
| Warung Ecosystem UI / AI proxy | [apps/warung-ecosystem/CONTEXT.md](apps/warung-ecosystem/CONTEXT.md) | `npm run build` / `npm run lint` |
| Merchant OS / license / webhooks | [apps/ai-vertical/CONTEXT.md](apps/ai-vertical/CONTEXT.md) | `npm run check` |
| Logistics map & routing UI | [apps/ai-logistik/CONTEXT.md](apps/ai-logistik/CONTEXT.md) | `npm run build` / `npm run lint` |
| Market analytics charts UI | [apps/ai-market/CONTEXT.md](apps/ai-market/CONTEXT.md) | `npm run build` / `npm run lint` |
| Offline BI Platform monorepo | [apps/bi-platform/CONTEXT.md](apps/bi-platform/CONTEXT.md) | `pnpm build` / `tsc` |
| Secret handling & `.env` setup | [_shared/security-policy.md](_shared/security-policy.md) | zero `.env` tracked in git |

## The one rule

Never commit `.env` files, API keys, tokens, credentials, `node_modules/`, or build artifacts. Run `python -I _tools/links.py` after structural edits.
