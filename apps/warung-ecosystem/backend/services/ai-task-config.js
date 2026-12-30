/**
 * AI Task Configuration System for RintisAI
 * 
 * Features:
 * - Task-based model selection (optimal model per feature)
 * - Knowledge base context chunking (load only relevant sections)
 * - Automatic provider fallback (maximize quota per provider)
 * - Centralized AI calling logic
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { callAIWithFallback } from '../config/aiProviders.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Task Configuration
 * Maps each feature to optimal model and knowledge base
 */
const TASK_CONFIG = {
  'hitung-hpp': {
    model: 'deepseek-v4-flash',  // Fast & cheap for math calculations
    knowledgeBase: 'hpp-rules.txt',
    systemPrompt: 'Anda adalah akuntan ahli RintisAI untuk bisnis kuliner Indonesia. Jawab ramah, ringkas, dan berbasis angka. Tampilkan HPP, margin kotor, dan saran operasional yang bisa langsung dipakai pemilik warung. Gunakan format yang mudah dibaca dengan bullet points dan contoh perhitungan konkret.'
  },
  
  'generate-sop': {
    model: 'deepseek-v4-pro',  // Reasoning model for structured output
    knowledgeBase: 'sop-warung.txt',
    systemPrompt: 'Anda adalah spesialis HRD RintisAI. Buat langkah kerja terstruktur anti-kecurangan untuk kru dapur, kasir, atau operasional warung. Gunakan bahasa Indonesia yang mudah ditempel ke grup WhatsApp karyawan. Format dengan checklist dan langkah-langkah yang jelas.'
  },
  
  'chat-kasir': {
    model: 'deepseek-v4-flash',  // Fast for real-time chat
    knowledgeBase: 'kasir-rules.txt',
    systemPrompt: 'Anda adalah AI kasir RintisAI. Bantu kasir warung dengan pertanyaan seputar transaksi, validasi pembayaran, dan tutup kas. Jawab singkat, praktis, dan langsung to the point. Berikan langkah-langkah yang bisa langsung diikuti.'
  },
  
  'analisis-kompetitor': {
    model: 'claude-3.5-sonnet',  // Best for complex analysis
    knowledgeBase: 'kompetitor-analysis.txt',
    systemPrompt: 'Anda adalah analis bisnis RintisAI. Analisis data kompetitor dan berikan rekomendasi taktis yang bisa diterapkan besok pagi. Fokus pada harga, operasional, dan diferensiasi. Berikan insight yang actionable, bukan teori umum.'
  },
  
  'business-advice': {
    model: 'deepseek-v4-pro',  // Reasoning for business advice
    knowledgeBase: null,  // No specific KB, general advice
    systemPrompt: 'Anda adalah konsultan operasional senior RintisAI. Temukan kebocoran modal harian warung kuliner dan berikan solusi praktis bebas jargon. Susun jawaban dalam: 1) Prioritas hari ini, 2) Risiko yang harus diwaspadai, 3) Langkah besok pagi.'
  },
  
  'smart-strategy': {
    model: 'claude-3.5-sonnet',  // Best for 5 Whys analysis
    knowledgeBase: null,
    systemPrompt: 'Anda adalah konsultan operasional RintisAI dengan expertise dalam metode 5 Whys dan Poka-Yoke. Analisis akar masalah dengan 5 Whys, lalu rancang sistem Poka-Yoke (mistake-proofing) yang mudah diterapkan di warung Indonesia. Berikan solusi praktis tanpa jargon teknis.'
  },
  
  'receipt-ocr': {
    model: 'gemini-2.5-flash',  // Best for vision/OCR tasks
    knowledgeBase: null,
    systemPrompt: 'Anda adalah OCR specialist RintisAI. Ekstrak data struk belanja dengan akurat. Format output harus konsisten dan mudah diparse. Jika ada item yang tidak jelas, tulis "tidak terbaca" dan jelaskan kenapa.'
  }
};

/**
 * Load knowledge base file content
 */
function loadKnowledgeBase(filename) {
  if (!filename) return '';
  
  const filePath = path.join(__dirname, '../knowledge', filename);
  
  try {
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf8');
      console.log(`[Knowledge Base] Loaded ${filename}: ${content.length} characters`);
      return content;
    }
    console.warn(`[Knowledge Base] ⚠️  File not found: ${filename}`);
    return '';
  } catch (error) {
    console.error(`[Knowledge Base] ❌ Error loading ${filename}:`, error.message);
    return '';
  }
}

/**
 * Select relevant context from knowledge base using keyword matching
 * 
 * Algorithm:
 * 1. Extract keywords from user input (words > 3 characters)
 * 2. Split knowledge base into sections (separated by \n\n)
 * 3. Score each section by keyword matches
 * 4. Return top 3 most relevant sections
 * 5. If no matches, return entire knowledge base
 */
function selectRelevantContext(userInput, knowledgeBase) {
  if (!knowledgeBase || knowledgeBase.trim() === '') {
    return '';
  }
  
  // Extract keywords from user input
  const keywords = userInput
    .toLowerCase()
    .split(/\s+/)
    .filter(word => word.length > 3)
    .filter(word => !/^\d+$/.test(word)); // Remove pure numbers
  
  if (keywords.length === 0) {
    console.log('[Context Chunking] No keywords found, returning full KB');
    return knowledgeBase;
  }
  
  console.log(`[Context Chunking] Keywords extracted: ${keywords.join(', ')}`);
  
  // Split knowledge base into sections
  const sections = knowledgeBase.split(/\n\n+/);
  
  // Score each section
  const scoredSections = sections.map(section => {
    const sectionLower = section.toLowerCase();
    const matchCount = keywords.filter(kw => sectionLower.includes(kw)).length;
    return { section, matchCount };
  });
  
  // Filter sections with at least 1 match
  const matchedSections = scoredSections.filter(s => s.matchCount > 0);
  
  if (matchedSections.length === 0) {
    console.log('[Context Chunking] No matching sections, returning full KB');
    return knowledgeBase;
  }
  
  // Sort by match count and take top 3
  matchedSections.sort((a, b) => b.matchCount - a.matchCount);
  const topSections = matchedSections.slice(0, 3);
  
  console.log(`[Context Chunking] Selected ${topSections.length} sections (scores: ${topSections.map(s => s.matchCount).join(', ')})`);
  
  // Join selected sections
  const relevantContext = topSections.map(s => s.section).join('\n\n');
  
  console.log(`[Context Chunking] Context size: ${relevantContext.length} chars (from ${knowledgeBase.length} chars)`);
  
  return relevantContext;
}

/**
 * Main function: Call AI with task-based configuration
 * 
 * @param {string} taskName - Task identifier (e.g., 'hitung-hpp')
 * @param {string} userInput - User's question or input
 * @param {Object} options - Additional options
 * @returns {Promise<Object>} { response, provider, model, task, duration, contextUsed }
 */
export async function callAIWithTask(taskName, userInput, options = {}) {
  const startTime = Date.now();
  
  // Validate task
  const task = TASK_CONFIG[taskName];
  if (!task) {
    const availableTasks = Object.keys(TASK_CONFIG).join(', ');
    throw new Error(
      `Task '${taskName}' tidak ditemukan. Available tasks: ${availableTasks}`
    );
  }
  
  console.log(`\n[AI Task] ========================================`);
  console.log(`[AI Task] Processing task: ${taskName}`);
  console.log(`[AI Task] Selected model: ${task.model}`);
  console.log(`[AI Task] User input: ${userInput.substring(0, 100)}...`);
  
  // Load knowledge base
  const fullKB = loadKnowledgeBase(task.knowledgeBase);
  
  // Select relevant context using keyword matching
  const relevantContext = selectRelevantContext(userInput, fullKB);
  
  // Build enhanced prompt with context
  let enhancedPrompt;
  if (relevantContext) {
    enhancedPrompt = `KONTEKS PENGETAHUAN:
${relevantContext}

---

PERTANYAAN USER:
${userInput}

INSTRUKSI:
- Jawab berdasarkan konteks pengetahuan di atas
- Jika pertanyaan di luar konteks, katakan dengan jelas
- Berikan jawaban praktis yang bisa langsung diterapkan`;
  } else {
    enhancedPrompt = userInput;
  }
  
  // Build payload for AI providers
  const payload = {
    contents: [
      {
        role: 'user',
        parts: [{ text: enhancedPrompt }]
      }
    ],
    systemInstruction: {
      parts: [{ text: task.systemPrompt }]
    }
  };
  
  // Call AI with automatic fallback across providers
  try {
    const result = await callAIWithFallback(payload, {
      preferredModel: task.model,
      timeout: options.timeout || 30000,
      maxRetries: options.maxRetries || 3
    });
    
    const totalDuration = Date.now() - startTime;
    
    console.log(`[AI Task] ✅ Task completed successfully`);
    console.log(`[AI Task] Provider: ${result.provider}`);
    console.log(`[AI Task] Total duration: ${totalDuration}ms`);
    console.log(`[AI Task] ========================================\n`);
    
    return {
      response: result.response,
      provider: result.provider,
      model: task.model,
      task: taskName,
      duration: totalDuration,
      contextUsed: relevantContext ? relevantContext.length : 0,
      attempts: result.attempts || []
    };
    
  } catch (error) {
    const totalDuration = Date.now() - startTime;
    
    console.error(`[AI Task] ❌ Task failed after ${totalDuration}ms`);
    console.error(`[AI Task] Error:`, error.message);
    console.error(`[AI Task] ========================================\n`);
    
    // Re-throw with additional context
    error.task = taskName;
    error.model = task.model;
    error.duration = totalDuration;
    throw error;
  }
}

/**
 * Get available tasks with their configuration
 */
export function getAvailableTasks() {
  return Object.keys(TASK_CONFIG).map(taskName => ({
    name: taskName,
    model: TASK_CONFIG[taskName].model,
    hasKnowledgeBase: !!TASK_CONFIG[taskName].knowledgeBase,
    knowledgeBase: TASK_CONFIG[taskName].knowledgeBase
  }));
}

/**
 * Get task configuration
 */
export function getTaskConfig(taskName) {
  return TASK_CONFIG[taskName] || null;
}

/**
 * Validate if task exists
 */
export function isValidTask(taskName) {
  return taskName in TASK_CONFIG;
}

export default {
  callAIWithTask,
  getAvailableTasks,
  getTaskConfig,
  isValidTask,
  TASK_CONFIG
};

// Made with Bob