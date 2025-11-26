const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'changeme';
const ACCESS_TOKEN_TTL = '1h';

/**
 * Create a signed JWT that encodes user identity and role.
 */
const generateAccessToken = (payload, options = {}) => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: ACCESS_TOKEN_TTL, ...options });
};

/**
 * Verify the provided bearer token and return decoded payload.
 */
const verifyToken = (token) => {
  return jwt.verify(token, JWT_SECRET);
};

module.exports = {
  generateAccessToken,
  verifyToken,
};

