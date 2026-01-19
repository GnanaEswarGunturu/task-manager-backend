const { verifyToken } = require('../utils/jwtHelper');
const User = require('../models/User');

/**
 * Authenticate Middleware
 * Verifies JWT token from Authorization header
 * Sets req.userId and req.userRole for use in route handlers
 */
const authenticate = (req, res, next) => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'No token provided. Use Authorization: Bearer <token>'
      });
    }

    // Extract token from header
    const token = authHeader.substring(7); // Remove 'Bearer '

    // Verify token
    const decoded = verifyToken(token);

    if (!decoded) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired token'
      });
    }

    // Set user ID in request for next middleware/route handler
    req.userId = decoded.id;

    // Fetch user role from database
    User.findById(decoded.id).then(user => {
      if (user) {
        req.userRole = user.role;
      }
    }).catch(err => {
      console.error('Error fetching user role:', err);
    });

    next();
  } catch (error) {
    console.error('Auth Middleware Error:', error);
    res.status(401).json({
      success: false,
      message: 'Authentication failed',
      error: error.message
    });
  }
};

/**
 * Role-Based Access Control (RBAC) Middleware
 * Restricts routes to users with specific roles
 * Usage: router.delete('/admin', authenticate, requireRole('admin'), deleteHandler)
 */
const requireRole = (allowedRoles) => {
  return async (req, res, next) => {
    try {
      const User = require('../models/User');
      const user = await User.findById(req.userId);

      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      // Check if user has required role
      if (!allowedRoles.includes(user.role)) {
        return res.status(403).json({
          success: false,
          message: `Access denied. Required role: ${allowedRoles.join(', ')}`
        });
      }

      // Attach user object to request for later use
      req.user = user;

      next();
    } catch (error) {
      console.error('RBAC Middleware Error:', error);
      res.status(500).json({
        success: false,
        message: 'Authorization check failed',
        error: error.message
      });
    }
  };
};

module.exports = {
  authenticate,
  requireRole
};
