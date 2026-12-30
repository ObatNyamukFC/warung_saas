import {
  processBusinessAdvice,
  processRecipeCosting,
  processSopGeneration,
  generateModularSOP,
  extractReceiptFromImage,
  processVoiceNote,
  createConfirmationPrompts,
  processConfirmations,
  processSmartStrategy
} from '../services/aiService.js';
import { sendSuccess, sendError } from '../utils/http.js';

export async function recipeCosting(req, res) {
  const { productName, sellPrice, targetPorsi, rawReceipt } = req.body;
  const result = await processRecipeCosting(productName, sellPrice, targetPorsi, rawReceipt);
  sendSuccess(res, result);
}

export async function businessAdvice(req, res) {
  const { dailyStory } = req.body;
  const result = await processBusinessAdvice(dailyStory);
  sendSuccess(res, result);
}

export async function generateSop(req, res) {
  const { sopDesc } = req.body;
  const result = await processSopGeneration(sopDesc);
  sendSuccess(res, result);
}

export async function generateModularSop(req, res) {
  const { role, actor, tasks, criticalPoints } = req.body;
  const result = await generateModularSOP(role, actor, tasks, criticalPoints);
  sendSuccess(res, result);
}

export async function extractReceipt(req, res) {
  const { imageBase64, mimeType } = req.body;
  
  if (!imageBase64 || !mimeType) {
    return sendError(res, 400, 'imageBase64 dan mimeType wajib diisi');
  }

  // Remove data URL prefix if present
  const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, '');
  
  const result = await extractReceiptFromImage(cleanBase64, mimeType);
  sendSuccess(res, result);
}

export async function extractReceiptBulk(req, res) {
  const { receipts } = req.body;
  
  if (!receipts || !Array.isArray(receipts) || receipts.length === 0) {
    return sendError(res, 400, 'receipts array wajib diisi (max 5 items)');
  }
  
  if (receipts.length > 5) {
    return sendError(res, 400, 'Maksimal 5 foto sekali proses');
  }
  
  // Process all receipts in parallel
  const processingPromises = receipts.map(async (receipt, index) => {
    try {
      const { imageBase64, mimeType } = receipt;
      
      if (!imageBase64 || !mimeType) {
        throw new Error('imageBase64 dan mimeType wajib diisi');
      }
      
      // Remove data URL prefix if present
      const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, '');
      
      const result = await extractReceiptFromImage(cleanBase64, mimeType);
      
      return {
        success: true,
        index,
        data: result
      };
    } catch (error) {
      return {
        success: false,
        index,
        error: error.message
      };
    }
  });
  
  // Wait for all to complete
  const results = await Promise.all(processingPromises);
  
  // Aggregate results
  const successful = results.filter(r => r.success);
  const failed = results.filter(r => !r.success);
  
  if (successful.length === 0) {
    return sendError(res, 500, 'Semua foto gagal diproses', {
      totalProcessed: 0,
      totalFailed: failed.length,
      failedItems: failed
    });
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
  
  sendSuccess(res, {
    success: true,
    message: `${successful.length} struk berhasil dicatat${failed.length > 0 ? `, ${failed.length} struk gagal terbaca` : ''}`,
    totalProcessed: successful.length,
    totalFailed: failed.length,
    successfulItems: successful,
    failedItems: failed,
    aggregatedData
  });
}

export async function processVoice(req, res) {
  const { voiceText } = req.body;
  
  if (!voiceText) {
    return sendError(res, 400, 'voiceText wajib diisi');
  }
  
  const result = await processVoiceNote(voiceText);
  sendSuccess(res, result);
}

export async function getConfirmationPrompts(req, res) {
  const { extractedData } = req.body;
  
  if (!extractedData) {
    return sendError(res, 400, 'extractedData wajib diisi');
  }
  
  const result = createConfirmationPrompts(extractedData);
  sendSuccess(res, result);
}

export async function submitConfirmations(req, res) {
  const { originalData, confirmations } = req.body;
  
  if (!originalData || !confirmations) {
    return sendError(res, 400, 'originalData dan confirmations wajib diisi');
  }
  
  const result = processConfirmations(originalData, confirmations);
  sendSuccess(res, result);
}

export async function smartStrategy(req, res) {
  const { userInput, userMetadata } = req.body;
  
  if (!userInput) {
    return sendError(res, 400, 'userInput wajib diisi');
  }
  
  // Merge with default metadata if not provided
  const metadata = {
    owner_name: userMetadata?.owner_name || 'Pemilik Warung',
    business_name: userMetadata?.business_name || 'Warung Kuliner',
    geographical_context: userMetadata?.geographical_context || 'Indonesia',
    business_type: userMetadata?.business_type || 'Warung Makan',
    ai_tone_preference: userMetadata?.ai_tone_preference || 'praktis dan langsung'
  };
  
  const result = await processSmartStrategy(userInput, metadata);
  sendSuccess(res, result);
}

/**
 * Unified Chat Handler with Cognitive Routing
 * Central gateway for all chatbot interactions
 */
export async function chatHandler(req, res) {
  const { routing_config, multi_modal_payload, session_telemetry } = req.body;
  
  if (!routing_config || !multi_modal_payload) {
    return sendError(res, 400, 'routing_config dan multi_modal_payload wajib diisi');
  }

  try {
    const userId = session_telemetry?.account_id || 'anonymous';
    const activeMode = routing_config.active_agent_mode || 'general-chat';
    
    // Dynamic Context Injection (can be extended to fetch from database)
    const metadataPersonalize = {
      owner_name: 'Pemilik Warung',
      business_name: 'Warung Kuliner',
      geographical_context: 'Indonesia',
      business_type: 'Warung Makan',
      ai_tone_preference: 'praktis dan langsung'
    };

    // Cognitive Routing based on active mode
    let result;
    
    switch (activeMode) {
      case 'smart-strategy':
        result = await processSmartStrategy(
          multi_modal_payload.text_prompt,
          metadataPersonalize
        );
        break;
      
      case 'recipe-costing':
        result = await processRecipeCosting(
          'Menu dari Chat',
          25000,
          50,
          multi_modal_payload.text_prompt
        );
        break;
      
      case 'vision-receipt':
        if (multi_modal_payload.media_attachments?.length > 0) {
          // Process multiple receipts in parallel
          const receipts = multi_modal_payload.media_attachments.map(att => ({
            imageBase64: att.data.replace(/^data:image\/\w+;base64,/, ''),
            mimeType: att.mimeType
          }));
          
          result = await processBulkReceipts(receipts);
        } else {
          throw new Error('Tidak ada foto yang di-upload untuk mode vision-receipt');
        }
        break;
      
      case 'voice-expense':
        result = await processVoiceNote(multi_modal_payload.text_prompt);
        break;
      
      case 'general-chat':
      default:
        // Fallback to smart strategy for general chat
        result = await processSmartStrategy(
          multi_modal_payload.text_prompt,
          metadataPersonalize
        );
        break;
    }

    sendSuccess(res, {
      status: 'success',
      mode: activeMode,
      data: result,
      metadata: {
        processed_at: new Date().toISOString(),
        user_id: userId
      }
    });

  } catch (error) {
    // Check if fallback is enabled
    if (routing_config.fallback_enabled && error.statusCode === 429) {
      // Rate limit hit - could implement fallback provider here
      return sendError(res, 429, 'Rate limit tercapai. Fallback provider belum dikonfigurasi.', {
        fallback_available: false
      });
    }
    
    sendError(res, 500, error.message);
  }
}

/**
 * Helper function to process bulk receipts
 */
async function processBulkReceipts(receipts) {
  const processingPromises = receipts.map(async (receipt, index) => {
    try {
      const result = await extractReceiptFromImage(receipt.imageBase64, receipt.mimeType);
      return {
        success: true,
        index,
        data: result
      };
    } catch (error) {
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
  
  successful.forEach(result => {
    const data = result.data;
    if (data.items) allItems.push(...data.items);
    if (data.total) grandTotal += data.total;
  });
  
  return {
    totalProcessed: successful.length,
    totalFailed: failed.length,
    aggregatedData: {
      items: allItems,
      total: grandTotal,
      receiptCount: successful.length
    },
    failedItems: failed
  };
}

// Made with Bob
