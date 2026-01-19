const jwt = require('jsonwebtoken');

/**
 * JWT Helper Functions
 * Handles token generation and verification
 */

/**
 * Generate JWT Token
 * @param {string} userId - The user ID to encode in token
 * @returns {string} - JWT token
 */
const generateToken = (userId) => {
  const token = jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE || '7d' }
  );
  
  return token;
};

/**
 * Verify JWT Token
 * @param {string} token - The JWT token to verify
 * @returns {object} - Decoded token data or null if invalid
 */
const verifyToken = (token) => {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return decoded;
  } catch (error) {
    console.error('JWT Verification Error:', error.message);
    return null;
  }
};

/**
 * Decode JWT Token (without verification)
 * @param {string} token - The JWT token to decode
 * @returns {object} - Decoded token data
 */
const decodeToken = (token) => {
  try {
    return jwt.decode(token);
  } catch (error) {
    console.error('JWT Decode Error:', error.message);
    return null;
  }
};

module.exports = {
  generateToken,
  verifyToken,
  decodeToken
};
