# BI Platform (Offline-Capable)

Turborepo monorepo for offline-capable business intelligence platform with geolocation-based market analysis.

## Inputs
- Reference: `../../_shared/security-policy.md`
- Working: `apps/web/`, `packages/db/`, `packages/modules/`, `packages/shared/`, `packages/sync/`, `system-design/`
- Env template: `apps/web/.env.example` (copy to `apps/web/.env` locally; never commit)

## Process
- Dev: `pnpm dev`
- Build: `pnpm build`

## Check
- `pnpm build`
- `pnpm lint`
