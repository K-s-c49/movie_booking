const { validationResult } = require('express-validator');

/**
 * Respond with validation errors if present, otherwise move on.
 */
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

module.exports = validateRequest;

