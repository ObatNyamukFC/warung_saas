/**
 * Centralized Error Handling Middleware
 * Handles all errors in Express application with user-friendly messages
 * while logging detailed errors for developers
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Custom Error Classes
 */
export class AppError extends Error {
  constructor(message, statusCode = 500, isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.timestamp = new Date().toISOString();
    Error.captureStackTrace(this, this.constructor);
  }
}

export class ValidationError extends AppError {
  constructor(message) {
    super(message, 400);
    this.name = 'ValidationError';
  }
}

export class AuthenticationError extends AppError {
  constructor(message = 'Authentication failed') {
    super(message, 401);
    this.name = 'AuthenticationError';
  }
}

export class AuthorizationError extends AppError {
  constructor(message = 'Access denied') {
    super(message, 403);
    this.name = 'AuthorizationError';
  }
}

export class NotFoundError extends AppError {
  constructor(message = 'Resource not found') {
    super(message, 404);
    this.name = 'NotFoundError';
  }
}

export class RateLimitError extends AppError {
  constructor(message = 'Too many requests') {
    super(message, 429);
    this.name = 'RateLimitError';
  }
}

export class ExternalAPIError extends AppError {
  constructor(message = 'External service error', provider = 'Unknown') {
    super(message, 503);
    this.name = 'ExternalAPIError';
    this.provider = provider;
  }
}

/**
 * Log error to file
 */
function logErrorToFile(error, req) {
  const logDir = path.join(__dirname, '../logs');
  const logFile = path.join(logDir, 'errors.log');
  
  // Create logs directory if not exists
  if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
  }
  
  const logEntry = {
    timestamp: new Date().toISOString(),
    method: req.method,
    url: req.originalUrl,
    ip: req.ip || req.connection.remoteAddress,
    userAgent: req.get('user-agent'),
    error: {
      name: error.name,
      message: error.message,
      statusCode: error.statusCode,
      stack: error.stack,
      isOperational: error.isOperational
    },
    body: req.body,
    query: req.query,
    params: req.params
  };
  
  // Append to log file
  fs.appendFileSync(
    logFile,
    JSON.stringify(logEntry, null, 2) + '\n---\n',
    'utf8'
  );
}

/**
 * Log error to console with colors
 */
function logErrorToConsole(error, req) {
  const colors = {
    reset: '\x1b[0m',
    red: '\x1b[31m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    gray: '\x1b[90m'
  };
  
  console.error('\n' + colors.red + '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━' + colors.reset);
  console.error(colors.red + '❌ ERROR OCCURRED' + colors.reset);
  console.error(colors.red + '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━' + colors.reset);
  
  console.error(colors.blue + '📍 Request:' + colors.reset);
  console.error(`   ${req.method} ${req.originalUrl}`);
  console.error(`   IP: ${req.ip || req.connection.remoteAddress}`);
  console.error(`   Time: ${new Date().toISOString()}`);
  
  console.error(colors.blue + '\n🔥 Error Details:' + colors.reset);
  console.error(`   Name: ${error.name}`);
  console.error(`   Message: ${error.message}`);
  console.error(`   Status: ${error.statusCode || 500}`);
  console.error(`   Operational: ${error.isOperational || false}`);
  
  if (error.provider) {
    console.error(`   Provider: ${error.provider}`);
  }
  
  if (Object.keys(req.body || {}).length > 0) {
    console.error(colors.blue + '\n📦 Request Body:' + colors.reset);
    console.error(colors.gray + JSON.stringify(req.body, null, 2) + colors.reset);
  }
  
  if (Object.keys(req.query || {}).length > 0) {
    console.error(colors.blue + '\n🔍 Query Params:' + colors.reset);
    console.error(colors.gray + JSON.stringify(req.query, null, 2) + colors.reset);
  }
  
  console.error(colors.blue + '\n📚 Stack Trace:' + colors.reset);
  console.error(colors.gray + error.stack + colors.reset);
  
  console.error(colors.red + '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━' + colors.reset + '\n');
}

/**
 * Get user-friendly error message
 */
function getUserFriendlyMessage(error) {
  // Map of error types to user-friendly messages
  const errorMessages = {
    'ValidationError': 'Data yang Anda masukkan tidak valid. Mohon periksa kembali.',
    'AuthenticationError': 'Autentikasi gagal. Silakan login kembali.',
    'AuthorizationError': 'Anda tidak memiliki akses ke resource ini.',
    'NotFoundError': 'Data yang Anda cari tidak ditemukan.',
    'RateLimitError': 'Terlalu banyak permintaan. Silakan coba lagi nanti.',
    'ExternalAPIError': 'Layanan eksternal sedang bermasalah. Silakan coba lagi.',
    'SyntaxError': 'Format data tidak valid.',
    'TypeError': 'Terjadi kesalahan dalam pemrosesan data.',
    'ReferenceError': 'Terjadi kesalahan sistem.',
    'MongoError': 'Terjadi kesalahan database.',
    'SequelizeError': 'Terjadi kesalahan database.'
  };
  
  // Check if error has custom message
  if (error.isOperational && error.message) {
    return error.message;
  }
  
  // Return mapped message or default
  return errorMessages[error.name] || 'Terjadi kesalahan. Silakan coba lagi.';
}

/**
 * Sanitize error for production
 */
function sanitizeError(error) {
  // Remove sensitive information
  const sanitized = {
    name: error.name,
    message: error.message,
    statusCode: error.statusCode
  };
  
  // Remove stack trace, file paths, API keys, etc.
  if (sanitized.message) {
    sanitized.message = sanitized.message
      .replace(/\/[^\s]+\.(js|ts|json)/g, '[FILE_PATH]')
      .replace(/[A-Za-z0-9]{20,}/g, '[REDACTED]')
      .replace(/sk-[A-Za-z0-9]+/g, '[API_KEY]')
      .replace(/Bearer\s+[A-Za-z0-9\-._~+\/]+=*/g, '[TOKEN]');
  }
  
  return sanitized;
}

/**
 * Main Error Handler Middleware
 */
export function errorHandler(err, req, res, next) {
  // Set default values
  err.statusCode = err.statusCode || 500;
  err.isOperational = err.isOperational || false;
  
  // Log error for developers
  logErrorToConsole(err, req);
  
  // Log to file in production
  if (process.env.NODE_ENV === 'production') {
    logErrorToFile(err, req);
  }
  
  // Prepare response
  const isDevelopment = process.env.NODE_ENV === 'development';
  
  const response = {
    success: false,
    error: getUserFriendlyMessage(err),
    timestamp: new Date().toISOString()
  };
  
  // Add more details in development
  if (isDevelopment) {
    response.details = {
      name: err.name,
      message: err.message,
      statusCode: err.statusCode,
      stack: err.stack,
      isOperational: err.isOperational
    };
    
    if (err.provider) {
      response.details.provider = err.provider;
    }
  }
  
  // Send response
  res.status(err.statusCode).json(response);
}

/**
 * 404 Not Found Handler
 */
export function notFoundHandler(req, res, next) {
  const error = new NotFoundError(`Route ${req.method} ${req.originalUrl} tidak ditemukan`);
  next(error);
}

/**
 * Async Handler Wrapper
 * Wraps async route handlers to catch errors automatically
 */
export function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

/**
 * Validation Error Handler
 * Converts validation errors to AppError
 */
export function handleValidationError(error) {
  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors).map(err => err.message);
    return new ValidationError(messages.join(', '));
  }
  return error;
}

/**
 * Database Error Handler
 */
export function handleDatabaseError(error) {
  // MongoDB duplicate key error
  if (error.code === 11000) {
    const field = Object.keys(error.keyValue)[0];
    return new ValidationError(`${field} sudah digunakan`);
  }
  
  // MongoDB cast error
  if (error.name === 'CastError') {
    return new ValidationError(`Format ${error.path} tidak valid`);
  }
  
  return error;
}

/**
 * JWT Error Handler
 */
export function handleJWTError(error) {
  if (error.name === 'JsonWebTokenError') {
    return new AuthenticationError('Token tidak valid');
  }
  
  if (error.name === 'TokenExpiredError') {
    return new AuthenticationError('Token sudah kadaluarsa');
  }
  
  return error;
}

/**
 * Process Unhandled Errors
 */
export function processError(error) {
  let processedError = error;
  
  // Handle different error types
  processedError = handleValidationError(processedError);
  processedError = handleDatabaseError(processedError);
  processedError = handleJWTError(processedError);
  
  return processedError;
}

/**
 * Global Unhandled Rejection Handler
 */
export function setupGlobalErrorHandlers() {
  process.on('unhandledRejection', (reason, promise) => {
    console.error('🔥 Unhandled Rejection at:', promise);
    console.error('Reason:', reason);
    
    // Log to file
    const logDir = path.join(__dirname, '../logs');
    const logFile = path.join(logDir, 'unhandled-rejections.log');
    
    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir, { recursive: true });
    }
    
    fs.appendFileSync(
      logFile,
      JSON.stringify({
        timestamp: new Date().toISOString(),
        type: 'UnhandledRejection',
        reason: reason?.toString(),
        stack: reason?.stack
      }, null, 2) + '\n---\n',
      'utf8'
    );
  });
  
  process.on('uncaughtException', (error) => {
    console.error('🔥 Uncaught Exception:', error);
    
    // Log to file
    const logDir = path.join(__dirname, '../logs');
    const logFile = path.join(logDir, 'uncaught-exceptions.log');
    
    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir, { recursive: true });
    }
    
    fs.appendFileSync(
      logFile,
      JSON.stringify({
        timestamp: new Date().toISOString(),
        type: 'UncaughtException',
        message: error.message,
        stack: error.stack
      }, null, 2) + '\n---\n',
      'utf8'
    );
    
    // Exit process
    process.exit(1);
  });
}

export default {
  errorHandler,
  notFoundHandler,
  asyncHandler,
  AppError,
  ValidationError,
  AuthenticationError,
  AuthorizationError,
  NotFoundError,
  RateLimitError,
  ExternalAPIError,
  setupGlobalErrorHandlers
};

// Made with Bob
