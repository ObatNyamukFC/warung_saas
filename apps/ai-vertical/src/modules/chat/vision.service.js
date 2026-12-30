/**
 * Vision Service - Image Processing & Receipt Extraction
 * Handles multi-modal AI interactions with images
 */

import { callGeminiVision } from '../../config/gemini.js';
import { logger } from '../../../utils/logger.js';

/**
 * Extract shopping receipt data from image using Gemini Vision
 */
export async function extractReceiptFromImage(imageBase64, mimeType) {
  const prompt = `Ekstrak data belanja dari gambar struk/nota ini.

INSTRUKSI:
1. Baca semua item belanja, jumlah, dan harga
2. Jika tulisan tidak jelas atau buram, gunakan logika konteks bisnis kuliner untuk menebak
3. Jika benar-benar tidak terbaca, tandai dengan [TIDAK JELAS] dan berikan tebakan terbaik
4. Format output dalam JSON dengan struktur:
{
  "items": [
    {"name": "nama barang", "quantity": "jumlah", "unit": "satuan", "price": harga_angka, "confidence": "high/medium/low"}
  ],
  "total": total_belanja_angka,
  "unclear_items": ["item yang tidak jelas terbaca"],
  "notes": "catatan tambahan jika ada"
}

CONTOH:
Jika tertulis "A_am 3kg 110.000" yang buram, output:
{"name": "Ayam", "quantity": "3", "unit": "kg", "price": 110000, "confidence": "medium"}

Berikan HANYA JSON, tanpa penjelasan tambahan.`;

  const systemPrompt = `Anda adalah AI ekstraksi data RintisAI yang ahli membaca struk belanja pasar tradisional Indonesia.
Anda memahami konteks bisnis kuliner dan bisa menebak item yang tidak jelas berdasarkan logika.
Fokus pada akurasi data harga dan nama bahan baku kuliner.`;

  const response = await callGeminiVision(imageBase64, mimeType, prompt, systemPrompt);
  
  // Parse JSON response
  try {
    // Remove markdown code blocks if present
    const cleanResponse = response.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    return JSON.parse(cleanResponse);
  } catch (error) {
    logger.error('Failed to parse receipt JSON', error);
    // If JSON parsing fails, return raw response with error flag
    return {
      success: false,
      raw_response: response,
      error: 'Gagal mem-parse JSON dari AI. Silakan coba lagi atau input manual.',
      items: [],
      total: 0
    };
  }
}

/**
 * Process voice note text for shopping data
 */
export async function processVoiceNote(voiceText) {
  if (!voiceText || voiceText.trim() === '') {
    throw new Error('voiceText wajib diisi');
  }

  const { callGeminiWithRetry } = await import('../../config/gemini.js');

  const prompt = `Ubah rekaman suara belanja berikut menjadi daftar terstruktur:

"${voiceText}"

Format output:
- Nama barang: jumlah @ harga
- Total: Rp xxx

Contoh:
Input: "catat belanja hari ini ayam tiga kilo seratus sepuluh ribu cabai tiga puluh dua ribu"
Output:
- Ayam: 3 kg @ Rp 110.000
- Cabai: @ Rp 32.000
- Total: Rp 142.000`;

  const systemPrompt = `Anda adalah asisten RintisAI yang mengubah voice note kasual menjadi data belanja terstruktur.
Pahami angka dalam bahasa Indonesia (seratus = 100, ribu = 000).
Fokus pada akurasi konversi angka dan nama bahan.`;

  const payload = {
    contents: [
      {
        role: 'user',
        parts: [{ text: prompt }]
      }
    ],
    systemInstruction: {
      parts: [{ text: systemPrompt }]
    }
  };

  return callGeminiWithRetry(payload);
}

/**
 * Create interactive confirmation for unclear receipt data
 */
export function createConfirmationPrompts(extractedData) {
  const prompts = [];
  
  if (!extractedData.items || extractedData.items.length === 0) {
    return {
      needsConfirmation: false,
      prompts: []
    };
  }
  
  // Check for low confidence items
  extractedData.items.forEach((item, index) => {
    if (item.confidence === 'low' || item.confidence === 'medium') {
      prompts.push({
        itemIndex: index,
        question: `Apakah item "${item.name}" dengan harga Rp ${item.price.toLocaleString('id-ID')} sudah benar?`,
        suggestions: [
          { label: 'Ya, benar', action: 'confirm' },
          { label: 'Ubah nama', action: 'edit_name' },
          { label: 'Ubah harga', action: 'edit_price' },
          { label: 'Hapus item', action: 'delete' }
        ],
        currentData: item
      });
    }
  });
  
  // Check for unclear items
  if (extractedData.unclear_items && extractedData.unclear_items.length > 0) {
    extractedData.unclear_items.forEach((unclearItem) => {
      prompts.push({
        itemIndex: -1,
        question: `Item tidak terbaca: "${unclearItem}". Apa nama item yang benar?`,
        suggestions: [
          { label: 'Ayam', value: 'Ayam' },
          { label: 'Cabai', value: 'Cabai' },
          { label: 'Beras', value: 'Beras' },
          { label: 'Minyak', value: 'Minyak' },
          { label: 'Input manual', action: 'manual_input' }
        ],
        currentData: { name: unclearItem, price: 0, confidence: 'low' }
      });
    });
  }
  
  return {
    needsConfirmation: prompts.length > 0,
    prompts,
    originalData: extractedData
  };
}

/**
 * Process user confirmation and update receipt data
 */
export function processConfirmations(originalData, confirmations) {
  const updatedData = { ...originalData };
  const updatedItems = [...(originalData.items || [])];
  
  confirmations.forEach((confirmation) => {
    const { itemIndex, action, newValue } = confirmation;
    
    if (itemIndex >= 0 && itemIndex < updatedItems.length) {
      switch (action) {
        case 'confirm':
          updatedItems[itemIndex].confidence = 'high';
          break;
        case 'edit_name':
          updatedItems[itemIndex].name = newValue;
          updatedItems[itemIndex].confidence = 'high';
          break;
        case 'edit_price':
          updatedItems[itemIndex].price = Number(newValue);
          updatedItems[itemIndex].confidence = 'high';
          break;
        case 'delete':
          updatedItems.splice(itemIndex, 1);
          break;
      }
    } else if (action === 'add_item') {
      // Add new item from unclear data
      updatedItems.push({
        name: newValue.name,
        quantity: newValue.quantity || '',
        unit: newValue.unit || '',
        price: Number(newValue.price) || 0,
        confidence: 'high'
      });
    }
  });
  
  // Recalculate total
  updatedData.items = updatedItems;
  updatedData.total = updatedItems.reduce((sum, item) => sum + item.price, 0);
  updatedData.unclear_items = []; // Clear unclear items after processing
  
  return updatedData;
}

/**
 * Process bulk receipts in parallel
 */
export async function processBulkReceipts(receipts) {
  const processingPromises = receipts.map(async (receipt, index) => {
    try {
      const result = await extractReceiptFromImage(receipt.imageBase64, receipt.mimeType);
      return {
        success: true,
        index,
        data: result
      };
    } catch (error) {
      logger.error(`Failed to process receipt ${index}`, error);
      return {
        success: false,
        index,
        error: error.message
      };
    }
  });
  
  const results = await Promise.all(processingPromises);
  
  // Aggregate results
  const successful = results.filter(r => r.success);
  const failed = results.filter(r => !r.success);
  
  if (successful.length === 0) {
    throw new Error('Semua foto gagal diproses');
  }
  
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
  
  return {
    totalProcessed: successful.length,
    totalFailed: failed.length,
    aggregatedData: {
      items: allItems,
      total: grandTotal,
      unclear_items: unclearItems,
      notes: notes.join(' | '),
      receiptCount: successful.length
    },
    failedItems: failed
  };
}

// Made with Bob
