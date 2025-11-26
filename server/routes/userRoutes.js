const express = require('express');
const { getProfile, getUserBookings } = require('../controllers/userController');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/profile', authMiddleware, getProfile);
router.get('/bookings', authMiddleware, getUserBookings);

module.exports = router;

