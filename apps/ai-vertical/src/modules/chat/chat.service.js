/**
 * Chat Service - AI Chat & RAG Logic
 * Handles AI interactions, memory management, and multi-modal processing
 */

import { callGeminiWithRetry, callGeminiVision } from '../../config/gemini.js';
import { logger } from '../../../utils/logger.js';

/**
 * Build Gemini API payload
 */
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

/**
 * Process Business Advice
 */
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

/**
 * Process SOP Generation
 */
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

/**
 * Generate Modular SOP for specific role
 */
export async function generateModularSOP(role, actor, tasks, criticalPoints) {
  validateRequiredFields({ role, actor, tasks });

  const roleInstructions = {
    kitchen: `Fokus pada:
- Kebersihan dapur dan higienitas bahan
- Standar porsi dan konsistensi rasa
- Penerimaan dan penyimpanan bahan baku
- Pencegahan pemborosan bahan
- Keamanan pangan (food safety)`,
    
    cashier: `Fokus pada:
- Akurasi pencatatan uang masuk/keluar
- Rekonsiliasi QRIS dan pembayaran digital
- Pencegahan kecurangan keuangan (anti-fraud)
- Prosedur tutup kasir harian
- Handling komplain pelanggan`,
    
    'all-in-one': `Fokus pada semua aspek operasional untuk bisnis mikro dengan 1 karyawan multitasking`
  };

  const prompt = `Buat SOP ${role.toUpperCase()} untuk bisnis kuliner dengan detail berikut:

AKTOR: ${actor}
TUGAS: ${tasks}
POIN KRITIS/RAWAN: ${criticalPoints || 'Tidak ada poin khusus'}

${roleInstructions[role] || roleInstructions['all-in-one']}

FORMAT OUTPUT:
# SOP ${role.toUpperCase()}: [Judul Singkat]

## Tujuan
[Tujuan SOP ini]

## Langkah Kerja
1. [Langkah detail dengan sub-poin jika perlu]
2. [Langkah berikutnya]
...

## Poin Kritis & Pencegahan Fraud
- [Poin rawan dengan solusi]
- [Checklist anti-kecurangan]

## Formulir Audit
[Template checklist yang bisa di-print]

## Pesan WhatsApp untuk Karyawan
[Draft pesan singkat siap kirim ke grup WA]

---
Buat SOP yang praktis, mudah dipahami karyawan warung, dan bisa langsung diterapkan besok pagi.`;

  const systemPrompt = `Anda adalah spesialis HRD RintisAI yang ahli membuat SOP modular untuk UMKM kuliner Indonesia.
Anda memahami realitas lapangan: karyawan dengan pendidikan terbatas, risiko kecurangan, dan kebutuhan dokumen praktis.
Buat SOP yang anti-kecurangan, mudah diaudit, dan siap ditempel di dinding atau dikirim via WhatsApp.`;

  return callGeminiWithRetry(buildPayload(prompt, systemPrompt));
}

/**
 * Smart Strategy & Rules Generator
 * Uses 5 Whys Root Cause Analysis + Poka-Yoke mindset
 */
export async function processSmartStrategy(userInput, userMetadata = {}) {
  validateRequiredFields({ userInput });

  const prompt = `Analisis masalah operasional berikut menggunakan framework 5 Whys untuk menemukan akar masalah terdalam, lalu buat sistem pengunci perilaku (Poka-Yoke) yang menutup celah kesalahan:

MASALAH OPERASIONAL:
"${userInput}"

KONTEKS BISNIS:
- Nama Pemilik: ${userMetadata.owner_name || 'Pemilik Warung'}
- Nama Bisnis: ${userMetadata.business_name || 'Warung Kuliner'}
- Lokasi: ${userMetadata.geographical_context || 'Indonesia'}
- Tipe Bisnis: ${userMetadata.business_type || 'Warung Makan'}

INSTRUKSI ANALISIS:
1. Gunakan metode 5 Whys untuk menggali akar masalah terdalam
2. Identifikasi celah sistem yang memungkinkan masalah terjadi
3. Rancang solusi Poka-Yoke (fail-safe system) yang MENUTUP CELAH, bukan sekadar melarang

MINDSET POKA-YOKE:
- BUKAN: "Karyawan dilarang curang"
- TAPI: "Sistem dirancang agar karyawan GAK MUNGKIN dan GAK PUNYA KESEMPATAN berbuat salah"
- Fokus pada MEKANISME PENGUNCI, bukan aturan moral

OUTPUT FORMAT (STRICT JSON):
{
  "smart_advisor": {
    "root_cause_analysis": "Hasil analisis 5 Whys yang menggali akar masalah terdalam",
    "mindset_shift_solution": "Konsep sistem fail-safe yang mengunci celah perilaku"
  },
  "actionable_sop": {
    "document_title": "Judul SOP yang spesifik",
    "targeted_staff_role": "Role karyawan yang ditarget (Kasir/Dapur/All)",
    "operational_steps": [
      "Langkah 1: Aksi fisik yang menutup celah kesalahan",
      "Langkah 2: Mekanisme pengunci otomatis",
      "Langkah 3: Sistem audit tanpa intervensi manual"
    ],
    "poka_yoke_mechanisms": [
      "Mekanisme 1: Sistem yang mencegah kesalahan terjadi",
      "Mekanisme 2: Sistem yang mendeteksi kesalahan otomatis"
    ]
  }
}

PENTING: Berikan HANYA JSON yang valid, tanpa penjelasan tambahan atau markdown.`;

  const systemPrompt = `Anda adalah AI strategis RintisAI yang ahli dalam:
1. Root Cause Analysis menggunakan framework 5 Whys
2. Poka-Yoke (Fail-Safe System Design) untuk bisnis kuliner Indonesia
3. Merancang sistem mekanis yang menutup celah perilaku manusia

PRINSIP UTAMA:
- Jangan pernah membuat aturan moral atau larangan ("dilarang", "harus jujur", "wajib")
- Selalu rancang SISTEM MEKANIS yang membuat kesalahan TIDAK MUNGKIN terjadi
- Fokus pada MENUTUP CELAH KESEMPATAN, bukan mengandalkan integritas manusia
- Gunakan teknologi sederhana (blind entry, dual verification, auto-audit)

CONTOH POKA-YOKE:
❌ SALAH: "Kasir dilarang memanipulasi uang kembalian"
✅ BENAR: "Matikan visualisasi total omzet di layar kasir. Paksa blind entry uang fisik. Sistem backend auto-audit selisih."

Berikan output dalam format JSON yang ketat dan terstruktur.`;

  const response = await callGeminiWithRetry(buildPayload(prompt, systemPrompt));
  
  try {
    const cleanResponse = response.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    const parsedData = JSON.parse(cleanResponse);
    
    return {
      status: 'success',
      response_data: parsedData
    };
  } catch (error) {
    logger.error('Failed to parse Smart Strategy JSON', error);
    return {
      status: 'error',
      message: 'Gagal mem-parse JSON dari AI',
      raw_response: response,
      response_data: {
        smart_advisor: {
          root_cause_analysis: response,
          mindset_shift_solution: 'Silakan coba lagi atau hubungi support'
        },
        actionable_sop: {
          document_title: 'Error Parsing',
          targeted_staff_role: 'N/A',
          operational_steps: [],
          poka_yoke_mechanisms: []
        }
      }
    };
  }
}

/**
 * Process Fonnte WhatsApp Message
 */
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

// Made with Bob
