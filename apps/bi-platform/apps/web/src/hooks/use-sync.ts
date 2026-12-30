/**
 * useSync Hook
 * Manages offline sync operations
 */

import { useState, useEffect, useCallback } from 'react';
import { useSyncStore } from '@/store/sync-store';
import { syncQueue, db } from '@/lib/db';
import { api, endpoints } from '@/lib/api';

export interface UseSyncReturn {
  isOnline: boolean;
  isSyncing: boolean;
  lastSyncTime: Date | null;
  pendingChanges: number;
  syncProgress: number;
  error: string | null;
  sync: () => Promise<void>;
  clearPendingChanges: () => Promise<void>;
}

export function useSync(): UseSyncReturn {
  const {
    isOnline,
    isSyncing,
    lastSyncTime,
    pendingChanges,
    syncProgress,
    error,
    setOnline,
    setSyncing,
    setLastSyncTime,
    setPendingChanges,
    setSyncProgress,
    setError,
  } = useSyncStore();

  /**
   * Monitor online/offline status
   */
  useEffect(() => {
    const handleOnline = () => {
      setOnline(true);
      setError(null);
      // Auto sync when coming back online
      sync();
    };

    const handleOffline = () => {
      setOnline(false);
      setError('You are offline. Changes will be synced when connection is restored.');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [setOnline, setError]);

  /**
   * Update pending changes count
   */
  useEffect(() => {
    const updatePendingCount = async () => {
      try {
        const pending = await syncQueue.getPending();
        const count = pending.length;
        setPendingChanges(count);
      } catch (error) {
        console.error('Failed to get pending count:', error);
      }
    };

    updatePendingCount();
    
    // Update every 10 seconds
    const interval = setInterval(updatePendingCount, 10000);
    
    return () => clearInterval(interval);
  }, [setPendingChanges]);

  /**
   * Sync pending changes
   */
  const sync = useCallback(async () => {
    if (!isOnline || isSyncing) return;

    try {
      setSyncing(true);
      setError(null);
      setSyncProgress(0);

      // Get all pending items
      const pending = await syncQueue.getPending();
      
      if (pending.length === 0) {
        setSyncProgress(100);
        setLastSyncTime(new Date());
        return;
      }

      // Process each pending item
      let completed = 0;
      
      for (const item of pending) {
        try {
          // Sync to server based on operation type
          switch (item.operation) {
            case 'create':
              await api.post(`/${item.entityType}`, item.data);
              break;
            case 'update':
              await api.put(`/${item.entityType}/${item.entityId}`, item.data);
              break;
            case 'delete':
              await api.delete(`/${item.entityType}/${item.entityId}`);
              break;
          }

          // Remove from queue on success
          await syncQueue.remove(item.id);
          
          completed++;
          setSyncProgress(Math.round((completed / pending.length) * 100));
        } catch (error: any) {
          console.error(`Failed to sync item ${item.id}:`, error);
          
          // Increment retry count
          await syncQueue.incrementRetry(item.id);
          
          // If max retries reached, mark as failed
          if (item.retryCount >= 3) {
            setError(`Failed to sync ${item.entityType} after 3 attempts`);
          }
        }
      }

      setLastSyncTime(new Date());
      const remaining = await syncQueue.getPending();
      setPendingChanges(remaining.length);
    } catch (error: any) {
      console.error('Sync failed:', error);
      setError(error.message || 'Sync failed');
    } finally {
      setSyncing(false);
      setSyncProgress(0);
    }
  }, [
    isOnline,
    isSyncing,
    setSyncing,
    setError,
    setSyncProgress,
    setLastSyncTime,
    setPendingChanges,
  ]);

  /**
   * Clear all pending changes
   */
  const clearPendingChanges = useCallback(async () => {
    try {
      await syncQueue.clear();
      setPendingChanges(0);
    } catch (error) {
      console.error('Failed to clear pending changes:', error);
    }
  }, [setPendingChanges]);

  /**
   * Auto sync on mount and periodically
   */
  useEffect(() => {
    if (isOnline) {
      sync();
    }

    // Auto sync every 5 minutes
    const interval = setInterval(() => {
      if (isOnline && !isSyncing) {
        sync();
      }
    }, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, [isOnline, isSyncing, sync]);

  return {
    isOnline,
    isSyncing,
    lastSyncTime,
    pendingChanges,
    syncProgress,
    error,
    sync,
    clearPendingChanges,
  };
}

// Made with Bob
