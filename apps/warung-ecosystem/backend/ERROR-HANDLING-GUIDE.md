# 🛡️ Centralized Error Handling - Complete Guide

## 📋 Overview

Sistem error handling terpusat untuk Express.js yang memisahkan error message untuk user (user-friendly) dan developer (detailed logging).

## 🎯 Features

✅ **User-Friendly Messages** - User hanya lihat pesan yang mudah dipahami  
✅ **Detailed Logging** - Developer dapat full error details di terminal & log file  
✅ **Centralized Middleware** - Tidak perlu try-catch berulang di setiap route  
✅ **Custom Error Classes** - Error types yang spesifik (Validation, Auth, etc.)  
✅ **Async Handler** - Otomatis catch async errors  
✅ **File Logging** - Error disimpan ke file untuk audit  
✅ **Colored Console** - Error log dengan warna untuk readability  
✅ **Production Ready** - Sanitize sensitive data di production  

---

## 🚀 Quick Start

### 1. Setup Error Handler

Edit [`server.js`](server.js:1):

```javascript
import { 
  errorHandler, 
  notFoundHandler, 
  setupGlobalErrorHandlers 
} from './middlewares/errorHandler.js';

// Setup global handlers
setupGlobalErrorHandlers();

const app = express();

// ... your routes here ...

// 404 Handler (must be after all routes)
app.use(notFoundHandler);

// Error Handler (must be last)
app.use(errorHandler);
```

### 2. Use in Routes

**Before (with try-catch):**
```javascript
router.post('/api/users', async (req, res) => {
  try {
    const { name, email } = req.body;
    
    if (!name || !email) {
      return res.status(400).json({
        success: false,
        error: 'Name and email are required'
      });
    }
    
    const user = await createUser({ name, email });
    
    res.json({ success: true, data: user });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});
```

**After (with asyncHandler):**
```javascript
import { asyncHandler, ValidationError } from '../middlewares/errorHandler.js';

router.post('/api/users', asyncHandler(async (req, res) => {
  const { name, email } = req.body;
  
  if (!name || !email) {
    throw new ValidationError('Nama dan email wajib diisi');
  }
  
  const user = await createUser({ name, email });
  
  res.json({ success: true, data: user });
}));
```

**Benefits:**
- ✅ No try-catch needed
- ✅ Cleaner code
- ✅ Automatic error handling
- ✅ User-friendly messages
- ✅ Detailed logging

---

## 📚 Error Classes

### 1. AppError (Base Class)

Generic error dengan custom status code:

```javascript
import { AppError } from '../middlewares/errorHandler.js';

throw new AppError('Custom error message', 500);
```

### 2. ValidationError (400)

Untuk input validation errors:

```javascript
import { ValidationError } from '../middlewares/errorHandler.js';

if (!email.includes('@')) {
  throw new ValidationError('Format email tidak valid');
}
```

### 3. AuthenticationError (401)

Untuk authentication failures:

```javascript
import { AuthenticationError } from '../middlewares/errorHandler.js';

if (!token) {
  throw new AuthenticationError('Token tidak ditemukan');
}
```

### 4. AuthorizationError (403)

Untuk permission/access denied:

```javascript
import { AuthorizationError } from '../middlewares/errorHandler.js';

if (!user.isAdmin) {
  throw new AuthorizationError('Hanya admin yang bisa akses');
}
```

### 5. NotFoundError (404)

Untuk resource not found:

```javascript
import { NotFoundError } from '../middlewares/errorHandler.js';

const user = await findUserById(id);
if (!user) {
  throw new NotFoundError('User tidak ditemukan');
}
```

### 6. RateLimitError (429)

Untuk rate limiting:

```javascript
import { RateLimitError } from '../middlewares/errorHandler.js';

if (requestCount > 100) {
  throw new RateLimitError('Terlalu banyak permintaan');
}
```

### 7. ExternalAPIError (503)

Untuk external API failures:

```javascript
import { ExternalAPIError } from '../middlewares/errorHandler.js';

try {
  await callGeminiAPI();
} catch (error) {
  throw new ExternalAPIError('AI provider error', 'Gemini');
}
```

---

## 🎨 Response Format

### User Response (Production)

```json
{
  "success": false,
  "error": "Data yang Anda masukkan tidak valid. Mohon periksa kembali.",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### Developer Response (Development)

```json
{
  "success": false,
  "error": "Data yang Anda masukkan tidak valid. Mohon periksa kembali.",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "details": {
    "name": "ValidationError",
    "message": "Email format is invalid",
    "statusCode": 400,
    "stack": "Error: Email format is invalid\n    at ...",
    "isOperational": true
  }
}
```

---

## 📊 Console Logging

Error akan ditampilkan di console dengan format yang rapi:

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
❌ ERROR OCCURRED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📍 Request:
   POST /api/users
   IP: 127.0.0.1
   Time: 2024-01-15T10:30:00.000Z

🔥 Error Details:
   Name: ValidationError
   Message: Email format is invalid
   Status: 400
   Operational: true

📦 Request Body:
   {
     "name": "John",
     "email": "invalid-email"
   }

📚 Stack Trace:
   Error: Email format is invalid
       at validateEmail (/path/to/file.js:123:45)
       at processRequest (/path/to/file.js:456:78)
       ...
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## 📁 File Logging

Errors disimpan ke file untuk audit:

### Location
- **Errors:** `backend/logs/errors.log`
- **Unhandled Rejections:** `backend/logs/unhandled-rejections.log`
- **Uncaught Exceptions:** `backend/logs/uncaught-exceptions.log`

### Format
```json
{
  "timestamp": "2024-01-15T10:30:00.000Z",
  "method": "POST",
  "url": "/api/users",
  "ip": "127.0.0.1",
  "userAgent": "Mozilla/5.0...",
  "error": {
    "name": "ValidationError",
    "message": "Email format is invalid",
    "statusCode": 400,
    "stack": "Error: Email format is invalid...",
    "isOperational": true
  },
  "body": {
    "name": "John",
    "email": "invalid-email"
  },
  "query": {},
  "params": {}
}
---
```

---

## 🔧 Usage Examples

### Example 1: Simple Validation

```javascript
router.post('/api/products', asyncHandler(async (req, res) => {
  const { name, price } = req.body;
  
  if (!name) {
    throw new ValidationError('Nama produk wajib diisi');
  }
  
  if (price < 0) {
    throw new ValidationError('Harga tidak boleh negatif');
  }
  
  const product = await createProduct({ name, price });
  res.json({ success: true, data: product });
}));
```

### Example 2: Authentication Check

```javascript
router.get('/api/profile', asyncHandler(async (req, res) => {
  const token = req.headers.authorization;
  
  if (!token) {
    throw new AuthenticationError('Token tidak ditemukan');
  }
  
  const user = await verifyToken(token);
  
  if (!user) {
    throw new AuthenticationError('Token tidak valid');
  }
  
  res.json({ success: true, data: user });
}));
```

### Example 3: Resource Not Found

```javascript
router.get('/api/users/:id', asyncHandler(async (req, res) => {
  const user = await findUserById(req.params.id);
  
  if (!user) {
    throw new NotFoundError('User tidak ditemukan');
  }
  
  res.json({ success: true, data: user });
}));
```

### Example 4: External API Error

```javascript
router.post('/api/ai/chat', asyncHandler(async (req, res) => {
  const { message } = req.body;
  
  if (!message) {
    throw new ValidationError('Pesan tidak boleh kosong');
  }
  
  try {
    const response = await callAIProvider(message);
    res.json({ success: true, response });
  } catch (error) {
    if (error.status === 429) {
      throw new RateLimitError('AI provider sedang sibuk');
    }
    throw new ExternalAPIError('Gagal menghubungi AI', 'Gemini');
  }
}));
```

### Example 5: Multiple Validations

```javascript
router.post('/api/register', asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;
  
  const errors = [];
  
  if (!username) errors.push('Username wajib diisi');
  if (!email) errors.push('Email wajib diisi');
  if (!password) errors.push('Password wajib diisi');
  if (password && password.length < 8) {
    errors.push('Password minimal 8 karakter');
  }
  
  if (errors.length > 0) {
    throw new ValidationError(errors.join(', '));
  }
  
  const user = await registerUser({ username, email, password });
  res.status(201).json({ success: true, data: user });
}));
```

### Example 6: Middleware Chain

```javascript
const checkAdmin = asyncHandler(async (req, res, next) => {
  const user = await getCurrentUser(req);
  
  if (!user) {
    throw new AuthenticationError('Silakan login');
  }
  
  if (!user.isAdmin) {
    throw new AuthorizationError('Hanya admin yang bisa akses');
  }
  
  req.user = user;
  next();
});

router.delete('/api/users/:id', checkAdmin, asyncHandler(async (req, res) => {
  await deleteUser(req.params.id);
  res.json({ success: true, message: 'User dihapus' });
}));
```

---

## 🔐 Security Features

### 1. Sanitize Sensitive Data

Error messages disanitize untuk production:

```javascript
// Original error
"API key sk-abc123xyz invalid at /home/user/app/config/api.js:45"

// Sanitized for user
"Terjadi kesalahan. Silakan coba lagi."

// Logged for developer (full details)
"API key [API_KEY] invalid at [FILE_PATH]:45"
```

### 2. Hide Stack Traces

Stack traces hanya ditampilkan di development mode.

### 3. Remove File Paths

File paths di-redact di production untuk security.

---

## 🎯 Best Practices

### 1. Always Use asyncHandler

```javascript
// ✅ Good
router.get('/api/users', asyncHandler(async (req, res) => {
  const users = await getUsers();
  res.json({ success: true, data: users });
}));

// ❌ Bad
router.get('/api/users', async (req, res) => {
  try {
    const users = await getUsers();
    res.json({ success: true, data: users });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

### 2. Use Specific Error Classes

```javascript
// ✅ Good
if (!email) {
  throw new ValidationError('Email wajib diisi');
}

// ❌ Bad
if (!email) {
  throw new Error('Email wajib diisi');
}
```

### 3. Provide Context

```javascript
// ✅ Good
throw new NotFoundError(`User dengan ID ${id} tidak ditemukan`);

// ❌ Bad
throw new NotFoundError('Not found');
```

### 4. Don't Expose Sensitive Info

```javascript
// ✅ Good
throw new AuthenticationError('Login gagal');

// ❌ Bad
throw new AuthenticationError('Password salah untuk user john@example.com');
```

### 5. Log Before Throwing

```javascript
// ✅ Good
try {
  await externalAPI();
} catch (error) {
  console.error('[External API Error]', error);
  throw new ExternalAPIError('Layanan eksternal error');
}
```

---

## 🐛 Troubleshooting

### Problem: Error tidak tertangkap

**Solution:**
- Pastikan `errorHandler` middleware di-register **paling akhir**
- Gunakan `asyncHandler` untuk async routes
- Check apakah error di-throw dengan benar

### Problem: User melihat stack trace

**Solution:**
- Set `NODE_ENV=production` di environment
- Pastikan error handler sudah terpasang
- Check response format

### Problem: Log file tidak terbuat

**Solution:**
- Check write permissions di folder `logs/`
- Pastikan folder `logs/` exists (akan auto-create)
- Check disk space

---

## 📊 Monitoring

### Check Error Logs

```bash
# View recent errors
tail -f backend/logs/errors.log

# Count errors today
grep "$(date +%Y-%m-%d)" backend/logs/errors.log | wc -l

# Find specific error type
grep "ValidationError" backend/logs/errors.log
```

### Error Statistics

```bash
# Most common errors
grep '"name":' backend/logs/errors.log | sort | uniq -c | sort -rn

# Errors by endpoint
grep '"url":' backend/logs/errors.log | sort | uniq -c | sort -rn
```

---

## 🔗 Related Files

- [`middlewares/errorHandler.js`](middlewares/errorHandler.js:1) - Main implementation
- [`server.js`](server.js:1) - Server integration
- [`routes/warung.js`](routes/warung.js:1) - Usage example
- [`examples/errorHandlerExample.js`](examples/errorHandlerExample.js:1) - Complete examples

---

## 🎓 Learn More

### Express Error Handling
- [Express Error Handling](https://expressjs.com/en/guide/error-handling.html)
- [Async Errors in Express](https://zellwk.com/blog/async-await-express/)

### Best Practices
- [Node.js Error Handling](https://nodejs.org/en/docs/guides/error-handling/)
- [Production Error Handling](https://www.joyent.com/node-js/production/design/errors)

---

## 📄 License

MIT License - Free to use and modify

---

**Last Updated:** 2024-01-15  
**Version:** 1.0.0  
**Status:** Production Ready ✅