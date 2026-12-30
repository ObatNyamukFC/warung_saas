/**
 * Sync Store
 * Global state management for offline sync
 */

import { create } from 'zustand';

export interface SyncStatus {
  isOnline: boolean;
  isSyncing: boolean;
  lastSyncTime: number | null;
  pendingChanges: number;
  syncProgress: number;
  error: string | null;
}

interface SyncState extends SyncStatus {
  setOnline: (isOnline: boolean) => void;
  setSyncing: (isSyncing: boolean) => void;
  setLastSyncTime: (time: number) => void;
  setPendingChanges: (count: number) => void;
  setSyncProgress: (progress: number) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

const initialState: SyncStatus = {
  isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
  isSyncing: false,
  lastSyncTime: null,
  pendingChanges: 0,
  syncProgress: 0,
  error: null,
};

export const useSyncStore = create<SyncState>((set) => ({
  ...initialState,

  setOnline: (isOnline) => set({ isOnline }),

  setSyncing: (isSyncing) => set({ isSyncing }),

  setLastSyncTime: (time) => set({ lastSyncTime: time }),

  setPendingChanges: (count) => set({ pendingChanges: count }),

  setSyncProgress: (progress) => set({ syncProgress: progress }),

  setError: (error) => set({ error }),

  reset: () => set(initialState),
}));

// Made with Bob
