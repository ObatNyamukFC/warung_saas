# Installation Instructions

## Problem: npm doesn't support `workspace:*` protocol

The project uses monorepo with workspace dependencies (`workspace:*`), which is **not supported by npm**. You need to use **pnpm** or **yarn** instead.

## Solution: Install with pnpm (Recommended)

### Step 1: Install pnpm globally
```bash
npm install -g pnpm
```

### Step 2: Install all dependencies
```bash
pnpm install
```

### Step 3: Verify installation
```bash
pnpm run typecheck
```

## Alternative: Use yarn

### Step 1: Install yarn globally
```bash
npm install -g yarn
```

### Step 2: Install all dependencies
```bash
yarn install
```

### Step 3: Verify installation
```bash
yarn typecheck
```

## After Installation

Once dependencies are installed, all TypeScript errors will be resolved and you can:

1. **Start development server**:
   ```bash
   pnpm run dev
   # or
   yarn dev
   ```

2. **Build for production**:
   ```bash
   pnpm run build
   # or
   yarn build
   ```

3. **Run type checking**:
   ```bash
   pnpm run typecheck
   # or
   yarn typecheck
   ```

## Why pnpm?

- ✅ Faster installation (uses hard links)
- ✅ Saves disk space (shared dependencies)
- ✅ Strict dependency resolution
- ✅ Native workspace support
- ✅ Better for monorepos

## Project Structure After Installation

```
node_modules/          # Root dependencies
packages/
  shared/node_modules/ # Package-specific dependencies
  db/node_modules/
  sync/node_modules/
  modules/node_modules/
apps/
  web/node_modules/    # Web app dependencies
```

## Troubleshooting

### Error: "Cannot find module 'react'"
**Solution**: Run `pnpm install` from root directory

### Error: "Cannot find namespace 'NodeJS'"
**Solution**: Ensure `@types/node` is installed (should be automatic)

### Error: "Module not found: Can't resolve '@bip/shared'"
**Solution**: Run `pnpm run build` to build all packages first

## Next Steps

After successful installation:
1. ✅ All TypeScript errors should be gone
2. ✅ You can start Phase 2: UI Components development
3. ✅ Development server should run without issues

---

**Current Status**: Phase 1 Complete (2,042 lines)
**Next Phase**: Phase 2 - Reusable UI Components (50+ components)