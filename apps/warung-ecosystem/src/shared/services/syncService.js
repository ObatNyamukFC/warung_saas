import { getPendingMutations, markMutationSynced } from './db';

const BACKEND = 'http://localhost:3001';

async function flush() {
  if (!navigator.onLine) return;
  const pending = await getPendingMutations();
  for (const mut of pending) {
    try {
      await fetch(`${BACKEND}${mut.path}`, {
        method: mut.method,
        headers: { 'Content-Type': 'application/json' },
        body: mut.data ? JSON.stringify(mut.data) : undefined,
        signal: AbortSignal.timeout(5000),
      });
      await markMutationSynced(mut.id);
    } catch {
      // will retry next time
    }
  }
}

export function initSyncService() {
  // Flush on startup if online
  flush();

  // Flush when coming back online
  window.addEventListener('online', () => {
    console.log('[Sync] Back online — flushing queue');
    flush();
  });

  // Periodic flush every 30s
  setInterval(flush, 30_000);
}
