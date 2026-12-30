# Warung Ecosystem

Frontend dashboard (React 19 + Vite 8) with a minimal Express sync and multi-provider AI proxy backend (`backend/`).

## Inputs
- Reference: `../../_shared/security-policy.md`
- Working: `src/`, `backend/`, `package.json`, `backend/package.json`
- Env template: `backend/.env.example` (copy to `backend/.env` locally; never commit)

## Process
- Frontend dev: `npm run dev`
- Backend dev: `cd backend && npm run dev`

## Check
- `npm run build`
- `npm run lint`
- `node --check backend/server.js`
