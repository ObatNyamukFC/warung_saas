/**
 * Warung Service - AI Chat & Business Logic
 * Handles AI interactions for Warung OS module
 * Now using task-based AI system with knowledge base context
 */

import { callAIWithTask } from './ai-task-config.js';
import { callAIVisionWithFallback } from '../config/aiProviders.js';

/**
 * Validate required fields
 */
function validateRequiredFields(fields) {
  for (const [field, value] of Object.entries(fields)) {
    if (value === undefined || value === null || String(value).trim() === '') {
      throw new Error(`Field wajib belum diisi: ${field}`);
    }
  }
}

/**
 * Process Recipe Costing Analysis
 */
export async function processRecipeCosting(productName, sellPrice, targetPorsi = 50, rawReceipt = '') {
  validateRequiredFields({ productName, sellPrice });

  const userInput = `Analisis margin resep untuk menu kuliner berikut.

Nama menu: ${productName}
Harga jual per porsi: Rp ${sellPrice}
Target produksi: ${targetPorsi} porsi
Rincian belanja bahan: ${rawReceipt || 'Belum ada rincian bahan. Gunakan asumsi bahan standar yang wajar.'}

Hitung HPP per porsi, margin kotor, titik rawan kebocoran modal, dan rekomendasi tindakan praktis.`;

  const result = await callAIWithTask('hitung-hpp', userInput);
  console.log(`[Recipe Costing] Processed by ${result.provider} (${result.model}) in ${result.duration}ms`);
  return result.response;
}

/**
 * Process Business Advice
 */
export async function processBusinessAdvice(dailyStory) {
  validateRequiredFields({ dailyStory });

  const userInput = `Berikan analisis bisnis taktis untuk kejadian operasional harian berikut:\n"${dailyStory}"`;

  const result = await callAIWithTask('business-advice', userInput);
  console.log(`[Business Advice] Processed by ${result.provider} (${result.model}) in ${result.duration}ms`);
  return result.response;
}

/**
 * Process SOP Generation
 */
export async function processSopGeneration(sopDesc) {
  validateRequiredFields({ sopDesc });

  const userInput = `Rancang lembar SOP formal berdasarkan kasus kerja berikut:\n"${sopDesc}"`;

  const result = await callAIWithTask('generate-sop', userInput);
  console.log(`[SOP Generation] Processed by ${result.provider} (${result.model}) in ${result.duration}ms`);
  return result.response;
}

/**
 * Process Smart Strategy (5 Whys + Poka-Yoke)
 */
export async function processSmartStrategy(userInput, userMetadata = {}) {
  validateRequiredFields({ userInput });

  const ownerName = userMetadata.owner_name || 'Pemilik Warung';
  const businessName = userMetadata.business_name || 'Warung Kuliner';
  const geoContext = userMetadata.geographical_context || 'Indonesia';
  const businessType = userMetadata.business_type || 'Warung Makan';

  const enhancedInput = `Analisis masalah operasional berikut menggunakan metode 5 Whys dan rancang sistem Poka-Yoke:

Masalah: ${userInput}

Konteks Bisnis:
- Pemilik: ${ownerName}
- Nama Usaha: ${businessName}
- Jenis: ${businessType}
- Lokasi: ${geoContext}

Berikan:
1. Analisis 5 Whys untuk menemukan akar masalah
2. Sistem Poka-Yoke (mistake-proofing) yang praktis
3. Langkah implementasi yang bisa dilakukan besok pagi`;

  const result = await callAIWithTask('smart-strategy', enhancedInput);
  console.log(`[Smart Strategy] Processed by ${result.provider} (${result.model}) in ${result.duration}ms`);
  return result.response;
}

/**
 * Process Receipt Extraction (OCR)
 */
export async function processReceiptExtraction(imageBase64, mimeType) {
  // Receipt OCR still uses vision API directly (not task-based yet)
  const prompt = `Ekstrak informasi dari struk belanja ini. Berikan dalam format:

NAMA TOKO: [nama toko]
TANGGAL: [tanggal]
ITEMS:
- [nama item] | Qty: [jumlah] | Harga: Rp [harga]
- [nama item] | Qty: [jumlah] | Harga: Rp [harga]
...
TOTAL: Rp [total]

Jika ada item yang tidak jelas, tulis "tidak terbaca".`;

  const result = await callAIVisionWithFallback(imageBase64, mimeType, prompt);
  console.log(`[Receipt OCR] Processed by ${result.provider} in ${result.duration}ms`);
  return result.response;
}

/**
 * Unified Chat Handler
 */
export async function processChatMessage(message, mode = 'general', context = {}) {
  const handlers = {
    'recipe-costing': () => processRecipeCosting(
      context.productName,
      context.sellPrice,
      context.targetPorsi,
      context.rawReceipt
    ),
    'business-advice': () => processBusinessAdvice(message),
    'sop-generation': () => processSopGeneration(message),
    'smart-strategy': () => processSmartStrategy(message, context.userMetadata),
    'chat-kasir': async () => {
      const result = await callAIWithTask('chat-kasir', message);
      console.log(`[Chat Kasir] Processed by ${result.provider} (${result.model}) in ${result.duration}ms`);
      return result.response;
    },
    'general': async () => {
      // For general chat, use business-advice task
      const result = await callAIWithTask('business-advice', message);
      console.log(`[General Chat] Processed by ${result.provider} (${result.model}) in ${result.duration}ms`);
      return result.response;
    }
  };

  const handler = handlers[mode] || handlers.general;
  return handler();
}

// Made with Bob
