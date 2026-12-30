/**
 * Image Processing Module for Receipt Scanning
 * Provides CamScanner-like features: edge detection, auto-crop, contrast enhancement
 */

class ImageProcessor {
  constructor() {
    this.canvas = document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d');
  }

  /**
   * Main processing pipeline: enhance image for OCR
   */
  async processReceiptImage(imageFile) {
    try {
      const img = await this.loadImage(imageFile);
      
      // Step 1: Detect and crop paper edges
      const cropped = await this.detectAndCrop(img);
      
      // Step 2: Enhance contrast and brightness
      const enhanced = await this.enhanceImage(cropped);
      
      // Step 3: Sharpen text
      const sharpened = await this.sharpenImage(enhanced);
      
      // Step 4: Convert to high-contrast black & white
      const final = await this.convertToBlackWhite(sharpened);
      
      return {
        processedImage: final,
        originalImage: img
      };
    } catch (error) {
      console.error('[ImageProcessor] Error:', error);
      throw error;
    }
  }

  /**
   * Load image from file
   */
  loadImage(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = e.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  /**
   * Detect paper edges and auto-crop
   */
  async detectAndCrop(img) {
    this.canvas.width = img.width;
    this.canvas.height = img.height;
    this.ctx.drawImage(img, 0, 0);
    
    const imageData = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);
    
    // Simple edge detection using brightness threshold
    const edges = this.detectEdges(imageData);
    const bounds = this.findPaperBounds(edges);
    
    // Crop to detected bounds
    const croppedCanvas = document.createElement('canvas');
    const croppedCtx = croppedCanvas.getContext('2d');
    
    const width = bounds.right - bounds.left;
    const height = bounds.bottom - bounds.top;
    
    croppedCanvas.width = width;
    croppedCanvas.height = height;
    
    croppedCtx.drawImage(
      this.canvas,
      bounds.left, bounds.top, width, height,
      0, 0, width, height
    );
    
    return croppedCanvas;
  }

  /**
   * Simple edge detection
   */
  detectEdges(imageData) {
    const data = imageData.data;
    const width = imageData.width;
    const height = imageData.height;
    const edges = new Uint8ClampedArray(width * height);
    
    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        const idx = (y * width + x) * 4;
        
        // Calculate brightness
        const brightness = (data[idx] + data[idx + 1] + data[idx + 2]) / 3;
        
        // Simple Sobel-like edge detection
        const topIdx = ((y - 1) * width + x) * 4;
        const bottomIdx = ((y + 1) * width + x) * 4;
        const leftIdx = (y * width + (x - 1)) * 4;
        const rightIdx = (y * width + (x + 1)) * 4;
        
        const topBright = (data[topIdx] + data[topIdx + 1] + data[topIdx + 2]) / 3;
        const bottomBright = (data[bottomIdx] + data[bottomIdx + 1] + data[bottomIdx + 2]) / 3;
        const leftBright = (data[leftIdx] + data[leftIdx + 1] + data[leftIdx + 2]) / 3;
        const rightBright = (data[rightIdx] + data[rightIdx + 1] + data[rightIdx + 2]) / 3;
        
        const gx = rightBright - leftBright;
        const gy = bottomBright - topBright;
        const magnitude = Math.sqrt(gx * gx + gy * gy);
        
        edges[y * width + x] = magnitude > 30 ? 255 : 0;
      }
    }
    
    return edges;
  }

  /**
   * Find paper boundaries from edge data
   */
  findPaperBounds(edges) {
    const width = this.canvas.width;
    const height = this.canvas.height;
    
    let minX = width, maxX = 0, minY = height, maxY = 0;
    let edgeCount = 0;
    
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        if (edges[y * width + x] > 0) {
          edgeCount++;
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    
    // Add padding and ensure bounds are valid
    const padding = 10;
    return {
      left: Math.max(0, minX - padding),
      top: Math.max(0, minY - padding),
      right: Math.min(width, maxX + padding),
      bottom: Math.min(height, maxY + padding)
    };
  }

  /**
   * Enhance contrast and brightness
   */
  async enhanceImage(canvas) {
    const ctx = canvas.getContext('2d');
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    
    // Auto-adjust contrast and brightness
    const { min, max } = this.findMinMax(data);
    const range = max - min;
    
    if (range > 0) {
      for (let i = 0; i < data.length; i += 4) {
        // Normalize and stretch contrast
        data[i] = ((data[i] - min) / range) * 255;
        data[i + 1] = ((data[i + 1] - min) / range) * 255;
        data[i + 2] = ((data[i + 2] - min) / range) * 255;
      }
    }
    
    ctx.putImageData(imageData, 0, 0);
    return canvas;
  }

  /**
   * Find min and max brightness values
   */
  findMinMax(data) {
    let min = 255, max = 0;
    
    for (let i = 0; i < data.length; i += 4) {
      const brightness = (data[i] + data[i + 1] + data[i + 2]) / 3;
      if (brightness < min) min = brightness;
      if (brightness > max) max = brightness;
    }
    
    return { min, max };
  }

  /**
   * Sharpen image for better text clarity
   */
  async sharpenImage(canvas) {
    const ctx = canvas.getContext('2d');
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    const width = canvas.width;
    const height = canvas.height;
    
    // Sharpening kernel
    const kernel = [
      0, -1, 0,
      -1, 5, -1,
      0, -1, 0
    ];
    
    const output = new Uint8ClampedArray(data.length);
    
    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        for (let c = 0; c < 3; c++) {
          let sum = 0;
          for (let ky = -1; ky <= 1; ky++) {
            for (let kx = -1; kx <= 1; kx++) {
              const idx = ((y + ky) * width + (x + kx)) * 4 + c;
              const kernelIdx = (ky + 1) * 3 + (kx + 1);
              sum += data[idx] * kernel[kernelIdx];
            }
          }
          const idx = (y * width + x) * 4 + c;
          output[idx] = Math.max(0, Math.min(255, sum));
        }
        output[(y * width + x) * 4 + 3] = 255; // Alpha
      }
    }
    
    const newImageData = new ImageData(output, width, height);
    ctx.putImageData(newImageData, 0, 0);
    return canvas;
  }

  /**
   * Convert to high-contrast black and white
   */
  async convertToBlackWhite(canvas) {
    const ctx = canvas.getContext('2d');
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    
    // Calculate adaptive threshold using Otsu's method
    const threshold = this.calculateOtsuThreshold(data);
    
    for (let i = 0; i < data.length; i += 4) {
      const brightness = (data[i] + data[i + 1] + data[i + 2]) / 3;
      const value = brightness > threshold ? 255 : 0;
      
      data[i] = value;
      data[i + 1] = value;
      data[i + 2] = value;
    }
    
    ctx.putImageData(imageData, 0, 0);
    return canvas;
  }

  /**
   * Calculate optimal threshold using Otsu's method
   */
  calculateOtsuThreshold(data) {
    // Build histogram
    const histogram = new Array(256).fill(0);
    const total = data.length / 4;
    
    for (let i = 0; i < data.length; i += 4) {
      const brightness = Math.floor((data[i] + data[i + 1] + data[i + 2]) / 3);
      histogram[brightness]++;
    }
    
    // Calculate threshold
    let sum = 0;
    for (let i = 0; i < 256; i++) {
      sum += i * histogram[i];
    }
    
    let sumB = 0;
    let wB = 0;
    let wF = 0;
    let maxVariance = 0;
    let threshold = 0;
    
    for (let i = 0; i < 256; i++) {
      wB += histogram[i];
      if (wB === 0) continue;
      
      wF = total - wB;
      if (wF === 0) break;
      
      sumB += i * histogram[i];
      const mB = sumB / wB;
      const mF = (sum - sumB) / wF;
      
      const variance = wB * wF * (mB - mF) * (mB - mF);
      
      if (variance > maxVariance) {
        maxVariance = variance;
        threshold = i;
      }
    }
    
    return threshold;
  }

  /**
   * Convert canvas to base64 data URL
   */
  canvasToDataURL(canvas, quality = 0.95) {
    return canvas.toDataURL('image/jpeg', quality);
  }

  /**
   * Convert canvas to blob
   */
  canvasToBlob(canvas, quality = 0.95) {
    return new Promise((resolve) => {
      canvas.toBlob(resolve, 'image/jpeg', quality);
    });
  }
}

// Export for use in other modules
window.ImageProcessor = ImageProcessor;

// Made with Bob
