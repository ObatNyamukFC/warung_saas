/**
 * Chat Controller - Handles all chat-related HTTP requests
 * Routes requests to appropriate services
 */

import {
  processBusinessAdvice,
  processRecipeCosting,
  processSopGeneration,
  generateModularSOP,
  processSmartStrategy,
  processFonnteMessage
} from './chat.service.js';

import {
  extractReceiptFromImage,
  processVoiceNote,
  createConfirmationPrompts,
  processConfirmations,
  processBulkReceipts
} from './vision.service.js';

import { sendSuccess, sendError } from '../../../utils/http.js';
import { logger } from '../../../utils/logger.js';

/**
 * Recipe Costing Analysis
 */
export async function recipeCosting(req, res) {
  try {
    const { productName, sellPrice, targetPorsi, rawReceipt } = req.body;
    const result = await processRecipeCosting(productName, sellPrice, targetPorsi, rawReceipt);
    sendSuccess(res, result);
  } catch (error) {
    logger.error('Recipe costing error', error);
    sendError(res, 500, error.message);
  }
}

/**
 * Business Advice
 */
export async function businessAdvice(req, res) {
  try {
    const { dailyStory } = req.body;
    const result = await processBusinessAdvice(dailyStory);
    sendSuccess(res, result);
  } catch (error) {
    logger.error('Business advice error', error);
    sendError(res, 500, error.message);
  }
}

/**
 * Generate SOP
 */
export async function generateSop(req, res) {
  try {
    const { sopDesc } = req.body;
    const result = await processSopGeneration(sopDesc);
    sendSuccess(res, result);
  } catch (error) {
    logger.error('SOP generation error', error);
    sendError(res, 500, error.message);
  }
}

/**
 * Generate Modular SOP
 */
export async function generateModularSop(req, res) {
  try {
    const { role, actor, tasks, criticalPoints } = req.body;
    const result = await generateModularSOP(role, actor, tasks, criticalPoints);
    sendSuccess(res, result);
  } catch (error) {
    logger.error('Modular SOP generation error', error);
    sendError(res, 500, error.message);
  }
}

/**
 * Extract Receipt from Image
 */
export async function extractReceipt(req, res) {
  try {
    const { imageBase64, mimeType } = req.body;
    
    if (!imageBase64 || !mimeType) {
      return sendError(res, 400, 'imageBase64 dan mimeType wajib diisi');
    }

    // Remove data URL prefix if present
    const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, '');
    
    const result = await extractReceiptFromImage(cleanBase64, mimeType);
    sendSuccess(res, result);
  } catch (error) {
    logger.error('Receipt extraction error', error);
    sendError(res, 500, error.message);
  }
}

/**
 * Extract Multiple Receipts (Bulk)
 */
export async function extractReceiptBulk(req, res) {
  try {
    const { receipts } = req.body;
    
    if (!receipts || !Array.isArray(receipts) || receipts.length === 0) {
      return sendError(res, 400, 'receipts array wajib diisi (max 5 items)');
    }
    
    if (receipts.length > 5) {
      return sendError(res, 400, 'Maksimal 5 foto sekali proses');
    }
    
    // Clean base64 data
    const cleanedReceipts = receipts.map(receipt => ({
      imageBase64: receipt.imageBase64.replace(/^data:image\/\w+;base64,/, ''),
      mimeType: receipt.mimeType
    }));
    
    const result = await processBulkReceipts(cleanedReceipts);
    
    sendSuccess(res, {
      success: true,
      message: `${result.totalProcessed} struk berhasil dicatat${result.totalFailed > 0 ? `, ${result.totalFailed} struk gagal terbaca` : ''}`,
      ...result
    });
  } catch (error) {
    logger.error('Bulk receipt extraction error', error);
    sendError(res, 500, error.message);
  }
}

/**
 * Process Voice Note
 */
export async function processVoice(req, res) {
  try {
    const { voiceText } = req.body;
    
    if (!voiceText) {
      return sendError(res, 400, 'voiceText wajib diisi');
    }
    
    const result = await processVoiceNote(voiceText);
    sendSuccess(res, result);
  } catch (error) {
    logger.error('Voice processing error', error);
    sendError(res, 500, error.message);
  }
}

/**
 * Get Confirmation Prompts for Unclear Data
 */
export async function getConfirmationPrompts(req, res) {
  try {
    const { extractedData } = req.body;
    
    if (!extractedData) {
      return sendError(res, 400, 'extractedData wajib diisi');
    }
    
    const result = createConfirmationPrompts(extractedData);
    sendSuccess(res, result);
  } catch (error) {
    logger.error('Confirmation prompts error', error);
    sendError(res, 500, error.message);
  }
}

/**
 * Submit User Confirmations
 */
export async function submitConfirmations(req, res) {
  try {
    const { originalData, confirmations } = req.body;
    
    if (!originalData || !confirmations) {
      return sendError(res, 400, 'originalData dan confirmations wajib diisi');
    }
    
    const result = processConfirmations(originalData, confirmations);
    sendSuccess(res, result);
  } catch (error) {
    logger.error('Submit confirmations error', error);
    sendError(res, 500, error.message);
  }
}

/**
 * Smart Strategy Generator
 */
export async function smartStrategy(req, res) {
  try {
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
  } catch (error) {
    logger.error('Smart strategy error', error);
    sendError(res, 500, error.message);
  }
}

/**
 * Unified Chat Handler with Cognitive Routing
 * Central gateway for all chatbot interactions
 */
export async function chatHandler(req, res) {
  try {
    const { routing_config, multi_modal_payload, session_telemetry } = req.body;
    
    if (!routing_config || !multi_modal_payload) {
      return sendError(res, 400, 'routing_config dan multi_modal_payload wajib diisi');
    }

    const userId = session_telemetry?.account_id || 'anonymous';
    const activeMode = routing_config.active_agent_mode || 'general-chat';
    
    // Dynamic Context Injection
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
    logger.error('Chat handler error', error);
    
    // Check if fallback is enabled
    if (req.body.routing_config?.fallback_enabled && error.statusCode === 429) {
      return sendError(res, 429, 'Rate limit tercapai. Fallback provider belum dikonfigurasi.', {
        fallback_available: false
      });
    }
    
    sendError(res, 500, error.message);
  }
}

/**
 * Process Fonnte WhatsApp Message
 */
export async function fonnteMessageHandler(req, res) {
  try {
    const { message } = req.body;
    
    if (!message) {
      return sendError(res, 400, 'message wajib diisi');
    }
    
    const result = await processFonnteMessage(message);
    sendSuccess(res, result);
  } catch (error) {
    logger.error('Fonnte message handler error', error);
    sendError(res, 500, error.message);
  }
}

// Made with Bob
