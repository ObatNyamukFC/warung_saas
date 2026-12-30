/**
 * Upload Queue Manager for Multi-Photo Receipt Processing
 * Handles up to 5 photos with preview grid and parallel processing
 */

class UploadQueueManager {
  constructor() {
    this.queue = []; // Array of {id, file, preview, processedBase64, originalBase64, mimeType}
    this.maxPhotos = 5;
    this.imageProcessor = new ImageProcessor();
    this.nextId = 1;
  }

  /**
   * Check if queue is full
   */
  isFull() {
    return this.queue.length >= this.maxPhotos;
  }

  /**
   * Get current queue size
   */
  size() {
    return this.queue.length;
  }

  /**
   * Add photo to queue
   */
  async addPhoto(file) {
    if (this.isFull()) {
      throw new Error(`Maksimal ${this.maxPhotos} foto sekali proses`);
    }

    const id = this.nextId++;
    
    try {
      // Process image with CamScanner-like enhancements
      const result = await this.imageProcessor.processReceiptImage(file);
      
      // Convert to base64
      const originalBase64 = await this.fileToBase64(file);
      const processedBase64 = this.imageProcessor.canvasToDataURL(result.processedImage);
      
      // Create preview URL
      const preview = processedBase64;
      
      const queueItem = {
        id,
        file,
        preview,
        processedBase64,
        originalBase64,
        mimeType: file.type,
        status: 'ready', // ready, processing, success, error
        result: null,
        error: null
      };
      
      this.queue.push(queueItem);
      return queueItem;
    } catch (error) {
      console.error('[UploadQueue] Error processing image:', error);
      
      // Fallback: use original image if processing fails
      const originalBase64 = await this.fileToBase64(file);
      const queueItem = {
        id,
        file,
        preview: originalBase64,
        processedBase64: originalBase64,
        originalBase64,
        mimeType: file.type,
        status: 'ready',
        result: null,
        error: null
      };
      
      this.queue.push(queueItem);
      return queueItem;
    }
  }

  /**
   * Remove photo from queue by ID
   */
  removePhoto(id) {
    const index = this.queue.findIndex(item => item.id === id);
    if (index !== -1) {
      this.queue.splice(index, 1);
      return true;
    }
    return false;
  }

  /**
   * Clear all photos from queue
   */
  clearQueue() {
    this.queue = [];
  }

  /**
   * Get all photos in queue
   */
  getQueue() {
    return [...this.queue];
  }

  /**
   * Process all photos in parallel
   */
  async processAllPhotos() {
    if (this.queue.length === 0) {
      throw new Error('Tidak ada foto dalam antrean');
    }

    // Mark all as processing
    this.queue.forEach(item => {
      item.status = 'processing';
    });

    // Create array of promises for parallel processing
    const processingPromises = this.queue.map(async (item) => {
      try {
        const response = await fetch('/api/ai/extract-receipt', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            imageBase64: item.processedBase64,
            mimeType: item.mimeType
          })
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const result = await response.json();
        
        // Update item status
        item.status = 'success';
        item.result = result;
        
        return {
          success: true,
          id: item.id,
          data: result
        };
      } catch (error) {
        // Update item status
        item.status = 'error';
        item.error = error.message;
        
        return {
          success: false,
          id: item.id,
          error: error.message
        };
      }
    });

    // Wait for all promises to complete (parallel execution)
    const results = await Promise.all(processingPromises);
    
    return this.aggregateResults(results);
  }

  /**
   * Aggregate results from multiple receipts
   */
  aggregateResults(results) {
    const successful = results.filter(r => r.success);
    const failed = results.filter(r => !r.success);
    
    if (successful.length === 0) {
      return {
        success: false,
        message: 'Semua foto gagal diproses',
        totalProcessed: 0,
        totalFailed: failed.length,
        failedItems: failed,
        aggregatedData: null
      };
    }

    // Aggregate all successful data
    const allItems = [];
    let grandTotal = 0;
    const unclearItems = [];
    const notes = [];

    successful.forEach(result => {
      const data = result.data;
      
      if (data.items && Array.isArray(data.items)) {
        allItems.push(...data.items);
      }
      
      if (data.total) {
        grandTotal += data.total;
      }
      
      if (data.unclear_items && Array.isArray(data.unclear_items)) {
        unclearItems.push(...data.unclear_items);
      }
      
      if (data.notes) {
        notes.push(data.notes);
      }
    });

    const aggregatedData = {
      items: allItems,
      total: grandTotal,
      unclear_items: unclearItems,
      notes: notes.join(' | '),
      receiptCount: successful.length
    };

    return {
      success: true,
      message: `${successful.length} struk berhasil dicatat${failed.length > 0 ? `, ${failed.length} struk gagal terbaca` : ''}`,
      totalProcessed: successful.length,
      totalFailed: failed.length,
      successfulItems: successful,
      failedItems: failed,
      aggregatedData
    };
  }

  /**
   * Convert file to base64
   */
  fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  /**
   * Get summary statistics
   */
  getStats() {
    return {
      total: this.queue.length,
      ready: this.queue.filter(i => i.status === 'ready').length,
      processing: this.queue.filter(i => i.status === 'processing').length,
      success: this.queue.filter(i => i.status === 'success').length,
      error: this.queue.filter(i => i.status === 'error').length,
      isFull: this.isFull(),
      canAdd: !this.isFull()
    };
  }
}

// Export for use in other modules
window.UploadQueueManager = UploadQueueManager;

// Made with Bob