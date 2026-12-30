# 📚 Task-Based AI System - Complete Guide

## 🎯 Overview

Sistem AI berbasis task untuk RintisAI yang mengoptimalkan penggunaan model AI dan quota provider dengan fitur:

- ✅ **Task-based model selection** - Setiap fitur pakai model yang paling optimal
- ✅ **Knowledge base context chunking** - Load hanya konteks yang relevan (hemat token)
- ✅ **Automatic provider fallback** - Maksimalkan quota 1 provider sebelum pindah ke berikutnya
- ✅ **Multi-model per provider** - 1 provider akses banyak model AI
- ✅ **Centralized error handling** - User-friendly messages, detail logs untuk developer

---

## 📁 Struktur File

```
backend/
├── knowledge/                      # Knowledge base per fitur
│   ├── hpp-rules.txt              # Aturan HPP & margin
│   ├── sop-warung.txt             # SOP operasional
│   ├── kasir-rules.txt            # Aturan kasir
│   └── kompetitor-analysis.txt    # Framework analisis kompetitor
│
├── services/
│   ├── ai-task-config.js          # Core: Task mapping & context chunking
│   └── warungService.js           # Service layer (refactored)
│
├── config/
│   └── aiProviders.js             # Provider config & fallback logic
│
├── examples/
│   └── taskConfigExample.js       # Usage examples
│
└── .env                            # API keys
```

---

## 🔧 Setup

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure API Keys

Edit file `.env`:

```env
# Provider Priority: 1=AgentRouter, 2=SwiftRouter, 3=BluesMinds, 4=Gemini

# Priority 1: AgentRouter
AGENTROUTER_API_KEY=sk-your-agentrouter-key-here

# Priority 2: SwiftRouter
SWIFTROUTER_API_KEY=sk-your-swiftrouter-key-here

# Priority 3: BluesMinds
BLUESMINDS_API_KEY=sk-your-bluesminds-key-here

# Priority 4: Gemini Direct (Fallback)
GEMINI_API_KEY=your-gemini-api-key-here
```

**Catatan:**
- Minimal 1 provider harus dikonfigurasi
- Sistem akan otomatis skip provider yang tidak ada API key-nya
- Semakin banyak provider, semakin tinggi availability

### 3. Verify Setup

```bash
node examples/taskConfigExample.js
```

Jika berhasil, akan muncul list available tasks.

---

## 🎨 Task Configuration

### Available Tasks

| Task Name | Model | Knowledge Base | Use Case |
|-----------|-------|----------------|----------|
| `hitung-hpp` | deepseek-v4-flash | hpp-rules.txt | Perhitungan HPP & margin |
| `generate-sop` | deepseek-v4-pro | sop-warung.txt | Generate SOP operasional |
| `chat-kasir` | deepseek-v4-flash | kasir-rules.txt | Chat real-time untuk kasir |
| `analisis-kompetitor` | claude-3.5-sonnet | kompetitor-analysis.txt | Analisis kompetitor |
| `business-advice` | deepseek-v4-pro | - | Saran bisnis umum |
| `smart-strategy` | claude-3.5-sonnet | - | 5 Whys + Poka-Yoke |
| `receipt-ocr` | gemini-2.5-flash | - | OCR struk belanja |

### Model Selection Strategy

**DeepSeek V4 Flash** (Cepat & Murah)
- Perhitungan matematis (HPP)
- Chat real-time (kasir)
- Response cepat < 2 detik

**DeepSeek V4 Pro** (Reasoning)
- Generate SOP terstruktur
- Business advice dengan analisis
- Butuh logical thinking

**Claude 3.5 Sonnet** (Complex Analysis)
- Analisis kompetitor
- 5 Whys methodology
- Parsing data kompleks

**Gemini 2.5 Flash** (Vision)
- OCR struk belanja
- Image processing
- Multi-modal tasks

---

## 💻 Usage

### Basic Usage

```javascript
import { callAIWithTask } from './services/ai-task-config.js';

// Example: Hitung HPP
const userInput = `
  Nama menu: Nasi Goreng
  Harga jual: Rp 15.000
  Target produksi: 50 porsi
  
  Belanja bahan:
  - Beras 5kg: Rp 75.000
  - Ayam 2kg: Rp 60.000
  - Bumbu: Rp 40.000
`;

const result = await callAIWithTask('hitung-hpp', userInput);

console.log(result.response);      // AI response
console.log(result.provider);      // Provider used (e.g., 'AgentRouter')
console.log(result.model);         // Model used (e.g., 'deepseek-v4-flash')
console.log(result.duration);      // Duration in ms
console.log(result.contextUsed);   // Context size in chars
```

### Advanced Usage with Options

```javascript
const result = await callAIWithTask('hitung-hpp', userInput, {
  timeout: 30000,      // Timeout in ms (default: 30000)
  maxRetries: 3        // Max retries per provider (default: 3)
});
```

### Error Handling

```javascript
try {
  const result = await callAIWithTask('hitung-hpp', userInput);
  console.log(result.response);
  
} catch (error) {
  console.error('Error:', error.message);
  console.error('Task:', error.task);
  console.error('Model:', error.model);
  console.error('Duration:', error.duration);
  
  // Check if all providers failed
  if (error.allProvidersFailed) {
    console.error('All providers failed!');
    console.error('Attempts:', error.attempts);
  }
}
```

---

## 🔄 Fallback Logic

### How It Works

```
User Request
    ↓
Select Task Config (model + knowledge base)
    ↓
Load Relevant Context (keyword matching)
    ↓
Try Provider 1 (AgentRouter) with selected model
    ↓
Success? → Return Response
    ↓ No (429/402 rate limit)
Try Provider 2 (SwiftRouter) with same model
    ↓
Success? → Return Response
    ↓ No (429/402 rate limit)
Try Provider 3 (BluesMinds) with same model
    ↓
Success? → Return Response
    ↓ No (429/402 rate limit)
Try Provider 4 (Gemini) if model supported
    ↓
Success? → Return Response
    ↓ No
All Failed → User-Friendly Error
```

### Provider Priority

1. **AgentRouter** (Priority 1)
   - Dicoba pertama
   - Paling murah/gratis
   - Support semua model

2. **SwiftRouter** (Priority 2)
   - Dicoba kalau AgentRouter limit
   - Support semua model

3. **BluesMinds** (Priority 3)
   - Dicoba kalau SwiftRouter limit
   - Support semua model

4. **Gemini Direct** (Priority 4)
   - Last resort
   - Hanya support Gemini models

### Rate Limit Detection

Sistem otomatis detect rate limit dari:
- HTTP status 429 (Too Many Requests)
- HTTP status 402 (Payment Required / Quota Exhausted)
- Error message keywords: "rate limit", "quota", "resource exhausted"

---

## 📊 Context Chunking

### How It Works

Alih-alih mengirim SELURUH knowledge base (ribuan karakter), sistem hanya mengirim bagian yang RELEVAN.

**Example:**

```
User: "Margin berapa yang aman untuk warung saya?"

Knowledge Base (hpp-rules.txt) punya 5 sections:
1. RUMUS DASAR (ada kata "margin") ← MATCH!
2. STANDAR MARGIN (ada kata "margin") ← MATCH!
3. KOMPONEN BIAYA (tidak ada "margin")
4. TITIK KEBOCORAN (tidak ada "margin")
5. REKOMENDASI (tidak ada "margin")

System kirim HANYA section 1 & 2 ke AI
Result: 200 chars vs 1000 chars (hemat 80% token!)
```

### Algorithm

1. Extract keywords dari user input (kata > 3 huruf)
2. Split knowledge base jadi sections (pisah per `\n\n`)
3. Hitung match score tiap section
4. Sort by score, ambil top 3 sections
5. Gabung jadi 1 string
6. Jika tidak ada match → kirim full KB (fallback)

### Benefits

✅ Hemat token (lebih murah)  
✅ AI lebih fokus (tidak distracted)  
✅ Response lebih cepat (payload kecil)  
✅ Tetap aman (fallback ke full KB)

---

## 🛠️ Customization

### Add New Task

Edit `backend/services/ai-task-config.js`:

```javascript
const TASK_CONFIG = {
  // ... existing tasks
  
  'new-task-name': {
    model: 'deepseek-v4-flash',        // Choose optimal model
    knowledgeBase: 'new-rules.txt',    // Or null if no KB
    systemPrompt: 'You are...'         // Define AI behavior
  }
};
```

### Add New Knowledge Base

1. Create file `backend/knowledge/new-rules.txt`
2. Write content with clear sections (separated by `\n\n`)
3. Add "BATASAN OUTPUT AI" at the end to limit AI scope

**Template:**

```
JUDUL KNOWLEDGE BASE

1. SECTION PERTAMA
Konten section pertama...

2. SECTION KEDUA
Konten section kedua...

3. SECTION KETIGA
Konten section ketiga...

BATASAN OUTPUT AI:
- Fokus HANYA pada topik X
- JANGAN bahas topik Y
- Berikan jawaban praktis
```

### Modify Model Selection

Edit `backend/services/ai-task-config.js`:

```javascript
'hitung-hpp': {
  model: 'claude-3.5-sonnet',  // Change to different model
  // ...
}
```

**Available Models:**
- `deepseek-v4-flash` - Fast & cheap
- `deepseek-v4-pro` - Reasoning
- `claude-3.5-sonnet` - Complex analysis
- `gemini-2.5-flash` - Vision/OCR
- `gemini-2.0-flash-exp` - Experimental

---

## 🧪 Testing

### Run Examples

```bash
# Show available tasks
node examples/taskConfigExample.js

# Test specific example (edit file first)
# Uncomment the example you want to test
node examples/taskConfigExample.js
```

### Test Individual Task

```javascript
import { callAIWithTask } from './services/ai-task-config.js';

// Test hitung-hpp
const result = await callAIWithTask('hitung-hpp', 'Test input');
console.log(result);
```

### Test Provider Fallback

Simulate rate limit by setting very short timeout:

```javascript
try {
  const result = await callAIWithTask('hitung-hpp', 'Test', {
    timeout: 100,  // Very short timeout
    maxRetries: 1
  });
} catch (error) {
  console.log('Fallback attempts:', error.attempts);
}
```

---

## 📈 Monitoring

### Check Provider Status

```javascript
import { getProviderStatus } from './config/aiProviders.js';

const status = getProviderStatus();
console.log(status);
// {
//   total: 4,
//   active: 3,
//   providers: [...]
// }
```

### Test All Providers

```javascript
import { testAllProviders } from './config/aiProviders.js';

const results = await testAllProviders();
console.log(results);
// [
//   { provider: 'AgentRouter', status: 'online', duration: 1234 },
//   { provider: 'SwiftRouter', status: 'offline', error: '...' },
//   ...
// ]
```

### View Logs

Logs akan muncul di console dengan format:

```
[AI Task] ========================================
[AI Task] Processing task: hitung-hpp
[AI Task] Selected model: deepseek-v4-flash
[Knowledge Base] Loaded hpp-rules.txt: 5432 characters
[Context Chunking] Keywords extracted: margin, aman, warung
[Context Chunking] Selected 2 sections (scores: 3, 2)
[Context Chunking] Context size: 1234 chars (from 5432 chars)
[AI Provider] Filtered to providers supporting deepseek-v4-flash: AgentRouter, SwiftRouter, BluesMinds
[AI Provider] Trying AgentRouter with model deepseek-v4-flash...
[AI Provider] ✅ AgentRouter (deepseek-v4-flash) succeeded in 1234ms
[AI Task] ✅ Task completed successfully
[AI Task] Provider: AgentRouter
[AI Task] Total duration: 1456ms
[AI Task] ========================================
```

---

## ⚠️ Troubleshooting

### Error: "No AI providers configured"

**Cause:** Tidak ada API key yang valid di `.env`

**Solution:**
1. Cek file `.env`
2. Pastikan minimal 1 API key terisi
3. Restart server

### Error: "All AI providers failed"

**Cause:** Semua provider rate limit atau down

**Solution:**
1. Tunggu beberapa menit (rate limit biasanya reset)
2. Cek status provider di dashboard masing-masing
3. Tambah provider baru di `.env`

### Error: "Task 'xxx' tidak ditemukan"

**Cause:** Task name salah atau belum didefinisikan

**Solution:**
1. Cek available tasks: `getAvailableTasks()`
2. Pastikan task name exact match (case-sensitive)
3. Tambah task baru di `ai-task-config.js` jika perlu

### Knowledge Base tidak load

**Cause:** File tidak ditemukan atau path salah

**Solution:**
1. Cek file ada di `backend/knowledge/`
2. Cek nama file exact match di `TASK_CONFIG`
3. Cek permission file (readable)

### Context chunking tidak akurat

**Cause:** Keyword matching terlalu simple

**Solution:**
1. Gunakan kata kunci yang lebih spesifik di knowledge base
2. Tambah synonym di user input
3. Upgrade ke semantic search (future enhancement)

---

## 🚀 Best Practices

### 1. Knowledge Base Design

✅ **DO:**
- Pisahkan jadi sections yang jelas (separated by `\n\n`)
- Gunakan heading yang deskriptif
- Tambahkan "BATASAN OUTPUT AI" di akhir
- Update berkala berdasarkan feedback

❌ **DON'T:**
- Campur topik berbeda dalam 1 file
- Tulis dalam 1 paragraf panjang tanpa section
- Gunakan bahasa yang terlalu teknis

### 2. Task Configuration

✅ **DO:**
- Pilih model yang sesuai dengan use case
- Tulis system prompt yang spesifik
- Test dengan berbagai input

❌ **DON'T:**
- Pakai model mahal untuk task simple
- System prompt terlalu generic
- Lupa test edge cases

### 3. Error Handling

✅ **DO:**
- Selalu wrap dengan try-catch
- Log error untuk debugging
- Show user-friendly message ke user

❌ **DON'T:**
- Expose API keys di error message
- Show stack trace ke user
- Ignore errors

### 4. Performance

✅ **DO:**
- Monitor response time
- Optimize knowledge base size
- Cache hasil jika memungkinkan

❌ **DON'T:**
- Load full KB jika tidak perlu
- Retry tanpa batas
- Block main thread

---

## 📞 Support

Jika ada pertanyaan atau issue:

1. Cek dokumentasi ini dulu
2. Lihat examples di `examples/taskConfigExample.js`
3. Cek logs untuk detail error
4. Contact: support@rintisai.com

---

## 📝 Changelog

### v1.0.0 (2026-06-22)
- ✅ Initial release
- ✅ Task-based model selection
- ✅ Knowledge base context chunking
- ✅ Multi-provider fallback
- ✅ 7 pre-configured tasks
- ✅ 4 knowledge base files

---

**Made with ❤️ by RintisAI Team**