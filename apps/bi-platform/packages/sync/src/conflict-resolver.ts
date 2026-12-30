/**
 * Conflict Resolver
 * Handles data conflicts between local and server
 */

import type { UUID } from '@bip/shared';

export type ConflictStrategy = 'SERVER_WINS' | 'CLIENT_WINS' | 'MERGE' | 'MANUAL';

export interface ConflictData {
  entityType: string;
  entityId: UUID;
  localData: any;
  serverData: any;
  localVersion: number;
  serverVersion: number;
  localTimestamp: number;
  serverTimestamp: number;
}

export interface ResolvedConflict {
  strategy: ConflictStrategy;
  resolvedData: any;
  requiresManualReview: boolean;
}

export class ConflictResolver {
  /**
   * Resolve conflict using specified strategy
   */
  async resolve(
    conflict: ConflictData,
    strategy: ConflictStrategy
  ): Promise<ResolvedConflict> {
    switch (strategy) {
      case 'SERVER_WINS':
        return this.serverWins(conflict);
      
      case 'CLIENT_WINS':
        return this.clientWins(conflict);
      
      case 'MERGE':
        return this.merge(conflict);
      
      case 'MANUAL':
        return this.manual(conflict);
      
      default:
        throw new Error(`Unknown conflict strategy: ${strategy}`);
    }
  }

  /**
   * Server wins strategy
   */
  private serverWins(conflict: ConflictData): ResolvedConflict {
    return {
      strategy: 'SERVER_WINS',
      resolvedData: conflict.serverData,
      requiresManualReview: false,
    };
  }

  /**
   * Client wins strategy
   */
  private clientWins(conflict: ConflictData): ResolvedConflict {
    return {
      strategy: 'CLIENT_WINS',
      resolvedData: conflict.localData,
      requiresManualReview: false,
    };
  }

  /**
   * Merge strategy
   */
  private merge(conflict: ConflictData): ResolvedConflict {
    const merged = this.mergeObjects(
      conflict.localData,
      conflict.serverData,
      conflict.localTimestamp,
      conflict.serverTimestamp
    );

    return {
      strategy: 'MERGE',
      resolvedData: merged,
      requiresManualReview: false,
    };
  }

  /**
   * Manual strategy
   */
  private manual(conflict: ConflictData): ResolvedConflict {
    return {
      strategy: 'MANUAL',
      resolvedData: null,
      requiresManualReview: true,
    };
  }

  /**
   * Merge two objects intelligently
   */
  private mergeObjects(
    local: any,
    server: any,
    localTimestamp: number,
    serverTimestamp: number
  ): any {
    const merged = { ...server };

    for (const key in local) {
      // Skip metadata fields
      if (['id', 'createdAt', 'version', 'syncState'].includes(key)) {
        continue;
      }

      // Use latest timestamp for updatedAt
      if (key === 'updatedAt') {
        merged[key] = Math.max(local[key], server[key] || 0);
        continue;
      }

      // Merge arrays
      if (Array.isArray(local[key]) && Array.isArray(server[key])) {
        merged[key] = this.mergeArrays(local[key], server[key]);
        continue;
      }

      // Merge nested objects
      if (
        typeof local[key] === 'object' &&
        local[key] !== null &&
        typeof server[key] === 'object' &&
        server[key] !== null
      ) {
        merged[key] = this.mergeObjects(
          local[key],
          server[key],
          localTimestamp,
          serverTimestamp
        );
        continue;
      }

      // Use local value if server doesn't have it
      if (local[key] !== undefined && server[key] === undefined) {
        merged[key] = local[key];
        continue;
      }

      // Use newer value based on timestamp
      if (localTimestamp > serverTimestamp) {
        merged[key] = local[key];
      }
    }

    return merged;
  }

  /**
   * Merge two arrays (remove duplicates)
   */
  private mergeArrays(local: any[], server: any[]): any[] {
    // For primitive arrays, use Set to remove duplicates
    if (local.length === 0 || typeof local[0] !== 'object') {
      return [...new Set([...server, ...local])];
    }

    // For object arrays, merge by id if available
    const merged = [...server];
    const serverIds = new Set(
      server.filter(item => item.id).map(item => item.id)
    );

    for (const item of local) {
      if (!item.id || !serverIds.has(item.id)) {
        merged.push(item);
      }
    }

    return merged;
  }

  /**
   * Determine best strategy for entity type
   */
  getDefaultStrategy(entityType: string): ConflictStrategy {
    const strategies: Record<string, ConflictStrategy> = {
      user: 'CLIENT_WINS',
      business: 'MERGE',
      location: 'SERVER_WINS',
      analysis: 'SERVER_WINS',
    };

    return strategies[entityType] || 'MERGE';
  }

  /**
   * Check if conflict can be auto-resolved
   */
  canAutoResolve(conflict: ConflictData): boolean {
    // Can't auto-resolve if versions are too far apart
    const versionDiff = Math.abs(conflict.localVersion - conflict.serverVersion);
    if (versionDiff > 5) {
      return false;
    }

    // Can't auto-resolve if timestamps are very close (potential race condition)
    const timeDiff = Math.abs(conflict.localTimestamp - conflict.serverTimestamp);
    if (timeDiff < 1000) { // Less than 1 second
      return false;
    }

    return true;
  }
}

// Made with Bob
