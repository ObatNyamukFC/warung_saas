# 🤖 Multi-Provider AI System - Complete Guide

## 📋 Overview

Sistem multi-provider AI dengan automatic fallback untuk menangani rate limit (HTTP 429) dan quota exhausted. Sistem akan otomatis mencoba provider berikutnya jika provider utama gagal.

## 🎯 Features

✅ **Automatic Fallback** - Otomatis coba provider berikutnya jika gagal  
✅ **Rate Limit Detection** - Deteksi HTTP 429 dan quota errors  
✅ **Retry Logic** - Retry dengan exponential backoff  
✅ **Provider Priority** - Urutan prioritas provider yang bisa dikonfigurasi  
✅ **Detailed Logging** - Log provider mana yang berhasil dipakai  
✅ **Health Monitoring** - Endpoint untuk cek status provider  
✅ **Vision Support** - OCR dan image processing dengan fallback  

---

## 🔧 Setup

### 1. Install Dependencies

Tidak ada dependency tambahan yang diperlukan. Sistem menggunakan native `fetch` API.

### 2. Configure API Keys

Edit file [`backend/.env`](backend/.env:1):

```env
# AI Provider Keys (Priority Order: 1=AgentRouter, 2=SwiftRouter, 3=BluesMinds, 4=Gemini)

# Priority 1: AgentRouter (https://agentrouter.org/console)
AGENTROUTER_API_KEY=your-agentrouter-key-here

# Priority 2: SwiftRouter (https://swiftrouter.com/)
SWIFTROUTER_API_KEY=your-swiftrouter-key-here

# Priority 3: BluesMinds (https://api.bluesminds.com/)
BLUESMINDS_API_KEY=your-bluesminds-key-here

# Priority 4: Gemini Direct (Fallback)
GEMINI_API_KEY=your-gemini-key-here
```

**Note:** Minimal 1 provider harus dikonfigurasi. Sistem akan otomatis skip provider yang tidak memiliki API key.

### 3. Start Server

```bash
cd warung-ecosystem/backend
npm start
```

Output akan menampilkan status provider:

```
🚀 Warung Ecosystem Backend running at http://localhost:3001

🤖 AI Providers (4/4 active):
   ✅ [P1] AgentRouter
   ✅ [P2] SwiftRouter
   ✅ [P3] BluesMinds
   ✅ [P4] Gemini
```

---

## 📚 Usage

### Basic Text Generation

```javascript
import { callAIWithFallback } from './config/aiProviders.js';

const payload = {
  contents: [
    {
      role: 'user',
      parts: [{ text: 'Jelaskan apa itu HPP?' }]
    }
  ],
  systemInstruction: {
    parts: [{ text: 'Anda adalah konsultan bisnis.' }]
  }
};

try {
  const result = await callAIWithFallback(payload);
  
  console.log('Provider used:', result.provider);
  console.log('Duration:', result.duration, 'ms');
  console.log('Response:', result.response);
  console.log('Attempts:', result.attempts.length);
} catch (error) {
  console.error('All providers failed:', error.message);
}
```

### Image OCR (Vision)

```javascript
import { callAIVisionWithFallback } from './config/aiProviders.js';

const base64Image = '...'; // Base64 encoded image
const mimeType = 'image/jpeg';
const prompt = 'Ekstrak teks dari gambar ini';

try {
  const result = await callAIVisionWithFallback(base64Image, mimeType, prompt);
  
  console.log('OCR Result:', result.response);
  console.log('Provider:', result.provider);
} catch (error) {
  console.error('OCR failed:', error.message);
}
```

### With Options

```javascript
const result = await callAIWithFallback(payload, {
  maxRetries: 3,    // Retry each provider max 3 times
  timeout: 30000    // 30 second timeout per request
});
```

---

## 🔄 How It Works

### Fallback Flow

```
1. Try Provider 1 (AgentRouter)
   ├─ Success → Return result
   └─ Rate Limit (429) → Try Provider 2

2. Try Provider 2 (SwiftRouter)
   ├─ Success → Return result
   └─ Rate Limit (429) → Try Provider 3

3. Try Provider 3 (BluesMinds)
   ├─ Success → Return result
   └─ Rate Limit (429) → Try Provider 4

4. Try Provider 4 (Gemini)
   ├─ Success → Return result
   └─ Failed → Throw error (all providers exhausted)
```

### Retry Strategy

Untuk setiap provider:
- **Max Retries:** 3 (configurable)
- **Backoff:** Exponential (1s, 2s, 4s)
- **Rate Limit:** Skip to next provider immediately
- **Other Errors:** Retry same provider with backoff

### Error Detection

Sistem mendeteksi rate limit dari:
- HTTP status code 429
- Error message keywords: "rate limit", "quota", "too many requests", "resource exhausted"

---

## 📊 Monitoring

### Health Check

```bash
curl http://localhost:3001/api/monitoring/health
```

Response:
```json
{
  "success": true,
  "status": "online",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "providers": {
    "total": 4,
    "active": 4,
    "configured": 4
  }
}
```

### Provider Status

```bash
curl http://localhost:3001/api/monitoring/providers
```

Response:
```json
{
  "success": true,
  "total": 4,
  "active": 4,
  "providers": [
    {
      "name": "AgentRouter",
      "priority": 1,
      "enabled": true,
      "configured": true
    },
    {
      "name": "SwiftRouter",
      "priority": 2,
      "enabled": true,
      "configured": true
    },
    {
      "name": "BluesMinds",
      "priority": 3,
      "enabled": true,
      "configured": true
    },
    {
      "name": "Gemini",
      "priority": 4,
      "enabled": true,
      "configured": true
    }
  ],
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### Test All Providers

```bash
curl http://localhost:3001/api/monitoring/test-providers
```

Response:
```json
{
  "success": true,
  "summary": {
    "total": 4,
    "online": 4,
    "offline": 0
  },
  "results": [
    {
      "provider": "AgentRouter",
      "status": "online",
      "duration": 1234
    },
    {
      "provider": "SwiftRouter",
      "status": "online",
      "duration": 987
    },
    {
      "provider": "BluesMinds",
      "status": "online",
      "duration": 1456
    },
    {
      "provider": "Gemini",
      "status": "online",
      "duration": 2100
    }
  ],
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

---

## 🎯 Real-World Example

### Express.js Route Handler

```javascript
import { callAIWithFallback } from '../config/aiProviders.js';

router.post('/recipe-costing', async (req, res) => {
  try {
    const { productName, sellPrice } = req.body;
    
    const payload = {
      contents: [
        {
          role: 'user',
          parts: [{ 
            text: `Analisis HPP untuk ${productName} dengan harga jual Rp ${sellPrice}` 
          }]
        }
      ],
      systemInstruction: {
        parts: [{ text: 'Anda adalah akuntan ahli.' }]
      }
    };
    
    // Call AI with automatic fallback
    const result = await callAIWithFallback(payload, {
      maxRetries: 3,
      timeout: 30000
    });
    
    // Log for monitoring
    console.log(`[API] Processed by ${result.provider} in ${result.duration}ms`);
    
    // Return to client
    res.json({
      success: true,
      response: result.response,
      metadata: {
        provider: result.provider,
        duration: result.duration,
        attempts: result.attempts.length
      }
    });
    
  } catch (error) {
    console.error('[API] All providers failed:', error.message);
    
    res.status(503).json({
      success: false,
      error: 'Semua AI provider sedang sibuk. Silakan coba lagi.',
      details: error.attempts
    });
  }
});
```

---

## 📝 Logging

Sistem akan log setiap attempt:

```
[AI Provider] Trying AgentRouter...
[AI Provider] ❌ AgentRouter failed after 1234ms: Rate limit exceeded
[AI Provider] ⚠️  AgentRouter rate limited, trying next provider...
[AI Provider] Trying SwiftRouter...
[AI Provider] ✅ SwiftRouter succeeded in 987ms
[AI Provider] Final result: SwiftRouter succeeded
[AI Provider] Total attempts: 2
```

---

## 🔐 Security Best Practices

1. **Never commit API keys** - Use `.env` file
2. **Rotate keys regularly** - Change keys setiap 3-6 bulan
3. **Monitor usage** - Track API calls untuk detect abuse
4. **Rate limiting** - Implement rate limiting di backend
5. **HTTPS only** - Gunakan HTTPS di production

---

## 🚀 Performance Tips

### 1. Provider Priority

Urutkan provider berdasarkan:
- **Speed** - Provider tercepat di priority 1
- **Reliability** - Provider paling stabil
- **Cost** - Provider termurah untuk high volume

### 2. Timeout Configuration

```javascript
// Fast response (chat)
await callAIWithFallback(payload, { timeout: 15000 });

// Complex task (analysis)
await callAIWithFallback(payload, { timeout: 60000 });
```

### 3. Retry Strategy

```javascript
// Quick retry for transient errors
await callAIWithFallback(payload, { maxRetries: 2 });

// Aggressive retry for critical operations
await callAIWithFallback(payload, { maxRetries: 5 });
```

---

## 🐛 Troubleshooting

### Problem: All providers failing

**Solution:**
1. Check API keys di `.env`
2. Verify internet connection
3. Check provider status pages
4. Review error logs

### Problem: Slow response time

**Solution:**
1. Reduce timeout value
2. Change provider priority
3. Optimize prompt length
4. Use faster model

### Problem: Rate limit too often

**Solution:**
1. Add more providers
2. Implement request queuing
3. Cache responses
4. Upgrade provider plan

---

## 📊 Monitoring Dashboard (Future)

Planned features:
- Real-time provider status
- Request/response metrics
- Error rate tracking
- Cost analysis per provider
- Alert notifications

---

## 🔗 API Reference

### `callAIWithFallback(payload, options)`

**Parameters:**
- `payload` (Object) - Gemini-format payload
  - `contents` (Array) - Message contents
  - `systemInstruction` (Object) - System prompt
- `options` (Object) - Optional settings
  - `maxRetries` (Number) - Max retries per provider (default: 3)
  - `timeout` (Number) - Timeout in ms (default: 30000)

**Returns:**
- `result` (Object)
  - `success` (Boolean) - Always true if no error
  - `provider` (String) - Provider name that succeeded
  - `response` (String) - AI response text
  - `duration` (Number) - Response time in ms
  - `attempts` (Array) - All attempts made

**Throws:**
- Error with `attempts` array if all providers fail

### `callAIVisionWithFallback(base64Image, mimeType, prompt, options)`

**Parameters:**
- `base64Image` (String) - Base64 encoded image
- `mimeType` (String) - Image MIME type (image/jpeg, image/png, image/webp)
- `prompt` (String) - Text prompt for vision task
- `options` (Object) - Same as `callAIWithFallback`

**Returns:** Same as `callAIWithFallback`

### `getProviderStatus()`

**Returns:**
- `status` (Object)
  - `total` (Number) - Total providers
  - `active` (Number) - Active providers
  - `providers` (Array) - Provider details

### `testAllProviders()`

**Returns:**
- `results` (Array) - Test results for each provider

---

## 📚 Examples

Lihat file [`examples/multiProviderExample.js`](examples/multiProviderExample.js:1) untuk contoh lengkap:

1. Simple text generation
2. Image OCR
3. Rate limit handling
4. Provider status check
5. Health check
6. Real-world API usage
7. Monitoring & logging

Run examples:
```bash
cd warung-ecosystem/backend
node examples/multiProviderExample.js
```

---

## 🎓 Learn More

### Provider Documentation

- **AgentRouter:** https://agentrouter.org/docs
- **SwiftRouter:** https://swiftrouter.com/docs
- **BluesMinds:** https://api.bluesminds.com/docs
- **Gemini:** https://ai.google.dev/docs

### Related Files

- [`config/aiProviders.js`](config/aiProviders.js:1) - Main implementation
- [`services/warungService.js`](services/warungService.js:1) - Usage in services
- [`routes/monitoring.js`](routes/monitoring.js:1) - Monitoring endpoints
- [`server.js`](server.js:1) - Server integration

---

## 📄 License

MIT License - Free to use and modify

---

## 👥 Support

Jika ada pertanyaan atau issue:
1. Check troubleshooting section
2. Review examples
3. Check provider status
4. Contact support

---

**Last Updated:** 2024-01-15  
**Version:** 1.0.0  
**Status:** Production Ready ✅