const express = require('express');
const { register, login, getMe } = require('../controllers/authController');
const { authenticate } = require('../middleware/authMiddleware');

const router = express.Router();

/**
 * Public Routes
 */

/**
 * POST /api/v1/auth/register
 * Register a new user
 * Body: { name, email, password }
 */
router.post('/register', register);

/**
 * POST /api/v1/auth/login
 * Login user
 * Body: { email, password }
 * Returns: { token, user }
 */
router.post('/login', login);

/**
 * Private Routes (require authentication)
 */

/**
 * GET /api/v1/auth/me
 * Get current user profile
 * Header: Authorization: Bearer <token>
 */
router.get('/me', authenticate, getMe);

module.exports = router;
