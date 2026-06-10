import { callGeminiWithRetry } from '../config/gemini.js';

function buildPayload(prompt, systemPrompt) {
  return {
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
}

function validateRequiredFields(fields) {
  for (const [field, value] of Object.entries(fields)) {
    if (value === undefined || value === null || String(value).trim() === '') {
      throw new Error(`Field wajib belum diisi: ${field}`);
    }
  }
}

export async function processRecipeCosting(productName, sellPrice, targetPorsi = 50, rawReceipt = '') {
  validateRequiredFields({ productName, sellPrice });

  const prompt = `Analisis margin resep untuk menu kuliner berikut.

Nama menu: ${productName}
Harga jual per porsi: Rp ${sellPrice}
Target produksi: ${targetPorsi} porsi
Rincian belanja bahan: ${rawReceipt || 'Belum ada rincian bahan. Gunakan asumsi bahan standar yang wajar.'}

Hitung HPP per porsi, margin kotor, titik rawan kebocoran modal, dan rekomendasi tindakan praktis.`;

  const systemPrompt = [
    'Anda adalah akuntan ahli RintisAI untuk bisnis kuliner Indonesia.',
    'Jawab ramah, ringkas, dan berbasis angka.',
    'Tampilkan HPP, margin kotor, dan saran operasional yang bisa langsung dipakai pemilik warung.'
  ].join(' ');

  return callGeminiWithRetry(buildPayload(prompt, systemPrompt));
}

export async function processBusinessAdvice(dailyStory) {
  validateRequiredFields({ dailyStory });

  const prompt = `Berikan analisis bisnis taktis untuk kejadian operasional harian berikut:\n"${dailyStory}"`;
  const systemPrompt = [
    'Anda adalah konsultan operasional senior RintisAI.',
    'Temukan kebocoran modal harian warung kuliner dan berikan solusi praktis bebas jargon.',
    'Susun jawaban dalam prioritas hari ini, risiko, dan langkah besok pagi.'
  ].join(' ');

  return callGeminiWithRetry(buildPayload(prompt, systemPrompt));
}

export async function processSopGeneration(sopDesc) {
  validateRequiredFields({ sopDesc });

  const prompt = `Rancang lembar SOP formal berdasarkan kasus kerja berikut:\n"${sopDesc}"`;
  const systemPrompt = [
    'Anda adalah spesialis HRD RintisAI.',
    'Buat langkah kerja terstruktur anti-kecurangan untuk kru dapur, kasir, atau operasional warung.',
    'Gunakan bahasa Indonesia yang mudah ditempel ke grup WhatsApp karyawan.'
  ].join(' ');

  return callGeminiWithRetry(buildPayload(prompt, systemPrompt));
}

export async function processFonnteMessage(message) {
  validateRequiredFields({ message });

  const lower = String(message).toLowerCase();

  if (lower.includes('sop')) {
    return processSopGeneration(message);
  }

  if (lower.includes('hpp') || lower.includes('margin') || lower.includes('struk') || lower.includes('belanja')) {
    return processRecipeCosting('Menu pelanggan WhatsApp', 0, 50, message);
  }

  return processBusinessAdvice(message);
}
