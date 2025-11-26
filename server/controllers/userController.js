const Booking = require('../models/Booking');

exports.getProfile = (req, res) => {
  return res.json({
    id: req.user._id,
    name: req.user.name,
    email: req.user.email,
    role: req.user.role,
  });
};

exports.getUserBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate({
        path: 'show',
        populate: { path: 'movie', select: 'title posterUrl' },
      })
      .sort({ createdAt: -1 });

    return res.json(bookings);
  } catch (error) {
    next(error);
  }
};

