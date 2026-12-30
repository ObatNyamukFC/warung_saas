/**
 * Authentication Middleware
 * JWT validation and user authentication
 * Ensures users are logged in before accessing protected resources
 */

import { logger } from '../../utils/logger.js';

/**
 * Simple JWT token validation (placeholder)
 * In production, use proper JWT library like jsonwebtoken
 * @param {string} token - JWT token
 * @returns {Object|null} Decoded user data or null if invalid
 */
function validateToken(token) {
  // TODO: Implement proper JWT validation when authentication is added
  // For now, this is a placeholder for future implementation
  
  if (!token || token === 'invalid') {
    return null;
  }

  // Mock validation - replace with actual JWT verification
  try {
    // const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // return decoded;
    
    // Placeholder: return mock user data
    return {
      userId: 'mock-user-id',
      email: 'user@example.com'
    };
  } catch (error) {
    return null;
  }
}

/**
 * Authentication middleware
 * Validates JWT token from Authorization header
 */
export function authenticateUser(req, res, next) {
  try {
    // Extract token from Authorization header
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      return res.status(401).json({
        success: false,
        error: 'Token autentikasi tidak ditemukan. Silakan login terlebih dahulu.',
        code: 'NO_TOKEN'
      });
    }

    // Expected format: "Bearer <token>"
    const parts = authHeader.split(' ');
    
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
      return res.status(401).json({
        success: false,
        error: 'Format token tidak valid. Gunakan format: Bearer <token>',
        code: 'INVALID_TOKEN_FORMAT'
      });
    }

    const token = parts[1];
    const user = validateToken(token);

    if (!user) {
      logger.warn('Invalid authentication token', {
        ip: req.ip,
        userAgent: req.get('user-agent')
      });

      return res.status(401).json({
        success: false,
        error: 'Token tidak valid atau sudah kadaluarsa. Silakan login kembali.',
        code: 'INVALID_TOKEN'
      });
    }

    // Attach user data to request object
    req.user = user;
    
    logger.info('User authenticated', {
      userId: user.userId,
      email: user.email
    });

    next();
  } catch (error) {
    logger.error('Error in authentication middleware', error);
    return res.status(500).json({
      success: false,
      error: 'Terjadi kesalahan saat memvalidasi autentikasi',
      code: 'AUTH_ERROR'
    });
  }
}

/**
 * Optional authentication middleware
 * Validates token if present, but allows request to proceed even without token
 */
export function optionalAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    
    if (authHeader) {
      const parts = authHeader.split(' ');
      
      if (parts.length === 2 && parts[0] === 'Bearer') {
        const token = parts[1];
        const user = validateToken(token);
        
        if (user) {
          req.user = user;
        }
      }
    }

    next();
  } catch (error) {
    logger.error('Error in optional auth middleware', error);
    next();
  }
}

/**
 * Check if user has required role/permission
 * @param {string[]} allowedRoles - Array of allowed roles
 */
export function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Autentikasi diperlukan',
        code: 'AUTHENTICATION_REQUIRED'
      });
    }

    const userRole = req.user.role || 'user';
    
    if (!allowedRoles.includes(userRole)) {
      logger.warn('Unauthorized access attempt', {
        userId: req.user.userId,
        userRole,
        requiredRoles: allowedRoles,
        path: req.path
      });

      return res.status(403).json({
        success: false,
        error: 'Anda tidak memiliki izin untuk mengakses resource ini',
        code: 'FORBIDDEN'
      });
    }

    next();
  };
}

// Made with Bob
