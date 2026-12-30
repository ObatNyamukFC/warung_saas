/**
 * Error Handler Middleware - Usage Examples
 * Demonstrates how to use centralized error handling
 */

import express from 'express';
import { 
  asyncHandler, 
  AppError,
  ValidationError,
  AuthenticationError,
  NotFoundError,
  RateLimitError,
  ExternalAPIError,
  errorHandler,
  notFoundHandler
} from '../middlewares/errorHandler.js';

const app = express();
app.use(express.json());

/**
 * Example 1: Basic Route with asyncHandler
 * No try-catch needed!
 */
app.get('/api/users/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  
  // Simulate database query
  const user = await findUserById(id);
  
  if (!user) {
    throw new NotFoundError('User tidak ditemukan');
  }
  
  res.json({ success: true, data: user });
}));

/**
 * Example 2: Validation Error
 */
app.post('/api/users', asyncHandler(async (req, res) => {
  const { name, email } = req.body;
  
  // Validate input
  if (!name || !email) {
    throw new ValidationError('Nama dan email wajib diisi');
  }
  
  if (!email.includes('@')) {
    throw new ValidationError('Format email tidak valid');
  }
  
  // Create user
  const user = await createUser({ name, email });
  
  res.status(201).json({ success: true, data: user });
}));

/**
 * Example 3: Authentication Error
 */
app.get('/api/profile', asyncHandler(async (req, res) => {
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

/**
 * Example 4: External API Error
 */
app.post('/api/ai/chat', asyncHandler(async (req, res) => {
  const { message } = req.body;
  
  if (!message) {
    throw new ValidationError('Pesan tidak boleh kosong');
  }
  
  try {
    const response = await callAIProvider(message);
    res.json({ success: true, response });
  } catch (error) {
    // Wrap external API error
    if (error.status === 429) {
      throw new RateLimitError('AI provider sedang sibuk. Silakan coba lagi.');
    }
    throw new ExternalAPIError('Gagal menghubungi AI provider', 'Gemini');
  }
}));

/**
 * Example 5: Rate Limit Error
 */
let requestCount = 0;
app.post('/api/send-email', asyncHandler(async (req, res) => {
  requestCount++;
  
  if (requestCount > 10) {
    throw new RateLimitError('Terlalu banyak permintaan. Coba lagi dalam 1 menit.');
  }
  
  await sendEmail(req.body);
  res.json({ success: true, message: 'Email terkirim' });
}));

/**
 * Example 6: Custom Error with Status Code
 */
app.delete('/api/users/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  
  const user = await findUserById(id);
  
  if (!user) {
    throw new NotFoundError('User tidak ditemukan');
  }
  
  if (user.role === 'admin') {
    throw new AppError('Admin tidak bisa dihapus', 403);
  }
  
  await deleteUser(id);
  res.json({ success: true, message: 'User berhasil dihapus' });
}));

/**
 * Example 7: Async Error in Service Layer
 */
app.post('/api/orders', asyncHandler(async (req, res) => {
  const { items } = req.body;
  
  if (!items || items.length === 0) {
    throw new ValidationError('Keranjang belanja kosong');
  }
  
  // Service layer can throw errors too
  const order = await createOrder(items); // This can throw errors
  
  res.status(201).json({ success: true, data: order });
}));

/**
 * Example 8: Multiple Validation Errors
 */
app.post('/api/register', asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;
  
  const errors = [];
  
  if (!username) errors.push('Username wajib diisi');
  if (!email) errors.push('Email wajib diisi');
  if (!password) errors.push('Password wajib diisi');
  if (password && password.length < 8) errors.push('Password minimal 8 karakter');
  
  if (errors.length > 0) {
    throw new ValidationError(errors.join(', '));
  }
  
  const user = await registerUser({ username, email, password });
  res.status(201).json({ success: true, data: user });
}));

/**
 * Example 9: Conditional Error Throwing
 */
app.put('/api/products/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { price } = req.body;
  
  const product = await findProductById(id);
  
  if (!product) {
    throw new NotFoundError('Produk tidak ditemukan');
  }
  
  if (price < 0) {
    throw new ValidationError('Harga tidak boleh negatif');
  }
  
  if (price > 1000000000) {
    throw new ValidationError('Harga terlalu tinggi');
  }
  
  const updated = await updateProduct(id, { price });
  res.json({ success: true, data: updated });
}));

/**
 * Example 10: Error in Middleware Chain
 */
const checkPermission = asyncHandler(async (req, res, next) => {
  const user = await getCurrentUser(req);
  
  if (!user) {
    throw new AuthenticationError('Silakan login terlebih dahulu');
  }
  
  if (!user.permissions.includes('admin')) {
    throw new AppError('Anda tidak memiliki akses', 403);
  }
  
  req.user = user;
  next();
});

app.delete('/api/admin/users/:id', checkPermission, asyncHandler(async (req, res) => {
  await deleteUser(req.params.id);
  res.json({ success: true, message: 'User dihapus' });
}));

// 404 Handler
app.use(notFoundHandler);

// Error Handler (must be last)
app.use(errorHandler);

// Mock functions for examples
async function findUserById(id) {
  return id === '1' ? { id: '1', name: 'John' } : null;
}

async function createUser(data) {
  return { id: '123', ...data };
}

async function verifyToken(token) {
  return token === 'valid-token' ? { id: '1', name: 'John' } : null;
}

async function callAIProvider(message) {
  // Simulate API call
  if (Math.random() > 0.5) {
    const error = new Error('Rate limit exceeded');
    error.status = 429;
    throw error;
  }
  return 'AI response';
}

async function sendEmail(data) {
  return true;
}

async function deleteUser(id) {
  return true;
}

async function createOrder(items) {
  if (items.some(item => item.price < 0)) {
    throw new ValidationError('Harga produk tidak valid');
  }
  return { id: '123', items, total: 100000 };
}

async function registerUser(data) {
  return { id: '123', ...data };
}

async function findProductById(id) {
  return id === '1' ? { id: '1', name: 'Product', price: 10000 } : null;
}

async function updateProduct(id, data) {
  return { id, ...data };
}

async function getCurrentUser(req) {
  return req.headers.authorization ? { id: '1', permissions: ['admin'] } : null;
}

// Start server
const PORT = 3002;
app.listen(PORT, () => {
  console.log(`\n📚 Error Handler Examples running at http://localhost:${PORT}`);
  console.log('\nTry these endpoints:');
  console.log('  GET  /api/users/1          - Success');
  console.log('  GET  /api/users/999        - Not Found Error');
  console.log('  POST /api/users            - Validation Error');
  console.log('  GET  /api/profile          - Authentication Error');
  console.log('  POST /api/ai/chat          - External API Error');
  console.log('  POST /api/send-email       - Rate Limit Error');
  console.log('  GET  /api/invalid-route    - 404 Error');
  console.log('');
});

export default app;

// Made with Bob
