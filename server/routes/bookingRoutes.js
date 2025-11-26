const express = require('express');
const { body } = require('express-validator');
const { createBooking, getBookingById, cancelBooking } = require('../controllers/bookingController');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.post(
  '/',
  authMiddleware,
  [
    body('showId').notEmpty().withMessage('showId is required'),
    body('seats').isArray({ min: 1 }).withMessage('At least one seat is required'),
  ],
  createBooking
);

router.get('/:id', authMiddleware, getBookingById);
router.delete('/:id', authMiddleware, cancelBooking);

module.exports = router;

