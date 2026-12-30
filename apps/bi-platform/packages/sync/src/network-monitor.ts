/**
 * Network Monitor
 * Monitors network connectivity and quality
 */

export type NetworkStatus = 'online' | 'offline' | 'slow';

export interface NetworkQuality {
  status: NetworkStatus;
  effectiveType: string; // '4g', '3g', '2g', 'slow-2g'
  downlink: number; // Mbps
  rtt: number; // Round-trip time in ms
  saveData: boolean;
}

export interface NetworkMonitorOptions {
  checkInterval?: number; // ms
  slowThreshold?: number; // ms RTT
  onStatusChange?: (status: NetworkStatus) => void;
  onQualityChange?: (quality: NetworkQuality) => void;
}

export class NetworkMonitor {
  private status: NetworkStatus = 'offline';
  private checkInterval: number;
  private slowThreshold: number;
  private intervalId?: ReturnType<typeof setInterval>;
  private onStatusChange?: (status: NetworkStatus) => void;
  private onQualityChange?: (quality: NetworkQuality) => void;

  constructor(options: NetworkMonitorOptions = {}) {
    this.checkInterval = options.checkInterval || 30000; // 30 seconds
    this.slowThreshold = options.slowThreshold || 1000; // 1 second
    this.onStatusChange = options.onStatusChange;
    this.onQualityChange = options.onQualityChange;

    this.initialize();
  }

  /**
   * Initialize network monitoring
   */
  private initialize(): void {
    // Check if running in browser
    if (typeof window !== 'undefined') {
      this.initializeBrowser();
    } else {
      this.initializeNode();
    }
  }

  /**
   * Initialize browser-specific monitoring
   */
  private initializeBrowser(): void {
    // Initial status check
    this.updateStatus();

    // Listen to online/offline events
    window.addEventListener('online', () => this.handleOnline());
    window.addEventListener('offline', () => this.handleOffline());

    // Listen to connection change events
    if ('connection' in navigator) {
      const connection = (navigator as any).connection;
      connection?.addEventListener('change', () => this.updateQuality());
    }

    // Periodic quality checks
    this.startPeriodicChecks();
  }

  /**
   * Initialize Node.js-specific monitoring
   */
  private initializeNode(): void {
    // For Node.js, we'll do periodic ping checks
    this.startPeriodicChecks();
  }

  /**
   * Start periodic network checks
   */
  private startPeriodicChecks(): void {
    this.intervalId = setInterval(() => {
      this.checkConnectivity();
    }, this.checkInterval);
  }

  /**
   * Stop periodic checks
   */
  stop(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = undefined;
    }
  }

  /**
   * Handle online event
   */
  private handleOnline(): void {
    this.updateStatus('online');
    this.updateQuality();
  }

  /**
   * Handle offline event
   */
  private handleOffline(): void {
    this.updateStatus('offline');
  }

  /**
   * Update network status
   */
  private updateStatus(newStatus?: NetworkStatus): void {
    const status = newStatus || (navigator.onLine ? 'online' : 'offline');
    
    if (status !== this.status) {
      this.status = status;
      this.onStatusChange?.(status);
    }
  }

  /**
   * Update network quality
   */
  private updateQuality(): void {
    const quality = this.getNetworkQuality();
    this.onQualityChange?.(quality);

    // Update status based on quality
    if (quality.status !== this.status) {
      this.status = quality.status;
      this.onStatusChange?.(quality.status);
    }
  }

  /**
   * Get current network quality
   */
  getNetworkQuality(): NetworkQuality {
    if (typeof window === 'undefined' || !navigator.onLine) {
      return {
        status: 'offline',
        effectiveType: 'unknown',
        downlink: 0,
        rtt: 0,
        saveData: false,
      };
    }

    const connection = (navigator as any).connection;
    
    if (!connection) {
      return {
        status: 'online',
        effectiveType: 'unknown',
        downlink: 0,
        rtt: 0,
        saveData: false,
      };
    }

    const rtt = connection.rtt || 0;
    const status: NetworkStatus = rtt > this.slowThreshold ? 'slow' : 'online';

    return {
      status,
      effectiveType: connection.effectiveType || 'unknown',
      downlink: connection.downlink || 0,
      rtt,
      saveData: connection.saveData || false,
    };
  }

  /**
   * Check connectivity by pinging server
   */
  private async checkConnectivity(): Promise<void> {
    try {
      const startTime = Date.now();
      
      // Try to fetch a small resource
      const response = await fetch('/api/health', {
        method: 'HEAD',
        cache: 'no-cache',
      });

      const rtt = Date.now() - startTime;

      if (response.ok) {
        const status: NetworkStatus = rtt > this.slowThreshold ? 'slow' : 'online';
        this.updateStatus(status);
      } else {
        this.updateStatus('offline');
      }
    } catch (error) {
      this.updateStatus('offline');
    }
  }

  /**
   * Get current status
   */
  getStatus(): NetworkStatus {
    return this.status;
  }

  /**
   * Check if online
   */
  isOnline(): boolean {
    return this.status === 'online' || this.status === 'slow';
  }

  /**
   * Check if offline
   */
  isOffline(): boolean {
    return this.status === 'offline';
  }

  /**
   * Check if connection is slow
   */
  isSlow(): boolean {
    return this.status === 'slow';
  }

  /**
   * Wait for online status
   */
  async waitForOnline(timeout?: number): Promise<boolean> {
    if (this.isOnline()) {
      return true;
    }

    return new Promise((resolve) => {
      const startTime = Date.now();
      
      const checkStatus = () => {
        if (this.isOnline()) {
          resolve(true);
          return;
        }

        if (timeout && Date.now() - startTime > timeout) {
          resolve(false);
          return;
        }

        setTimeout(checkStatus, 1000);
      };

      checkStatus();
    });
  }

  /**
   * Estimate sync time based on network quality
   */
  estimateSyncTime(dataSize: number): number {
    const quality = this.getNetworkQuality();
    
    if (quality.status === 'offline') {
      return Infinity;
    }

    // Convert dataSize (bytes) to megabits
    const dataMb = (dataSize * 8) / 1_000_000;
    
    // Estimate time in seconds
    const downloadTime = quality.downlink > 0 ? dataMb / quality.downlink : 10;
    const latency = quality.rtt / 1000; // Convert to seconds
    
    return (downloadTime + latency) * 1000; // Return in milliseconds
  }

  /**
   * Should defer sync based on network conditions
   */
  shouldDeferSync(dataSize: number): boolean {
    const quality = this.getNetworkQuality();
    
    // Defer if offline
    if (quality.status === 'offline') {
      return true;
    }

    // Defer if user has data saver enabled and data is large
    if (quality.saveData && dataSize > 1_000_000) { // > 1MB
      return true;
    }

    // Defer if connection is slow and data is large
    if (quality.status === 'slow' && dataSize > 5_000_000) { // > 5MB
      return true;
    }

    return false;
  }
}

// Made with Bob
