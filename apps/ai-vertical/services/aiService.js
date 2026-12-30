import { callGeminiWithRetry, callGeminiVision } from '../config/gemini.js';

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
  validateRequiredFields({ voiceText });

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

  return callGeminiWithRetry(buildPayload(prompt, systemPrompt));
}

/**
 * Generate modular SOP for specific role (Kitchen or Cashier)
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
 * Smart Strategy & Rules Generator (Consolidated Feature)
 * Combines: Business Advisor + SOP Generator with Poka-Yoke mindset
 * Framework: 5 Whys Root Cause Analysis + Fail-Safe System Design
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
  
  // Parse JSON response
  try {
    // Remove markdown code blocks if present
    const cleanResponse = response.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    const parsedData = JSON.parse(cleanResponse);
    
    return {
      status: 'success',
      response_data: parsedData
    };
  } catch (error) {
    // If JSON parsing fails, return structured error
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

// Made with Bob
