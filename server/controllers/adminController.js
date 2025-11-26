const User = require('../models/User');
const Movie = require('../models/Movie');
const Show = require('../models/Show');
const Booking = require('../models/Booking');

exports.getStats = async (req, res, next) => {
  try {
    const [totalUsers, totalMovies, totalShows, totalBookings] = await Promise.all([
      User.countDocuments(),
      Movie.countDocuments(),
      Show.countDocuments(),
      Booking.countDocuments(),
    ]);

    return res.json({
      totalUsers,
      totalMovies,
      totalShows,
      totalBookings,
    });
  } catch (error) {
    next(error);
  }
};

exports.listBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find()
      .populate('user', 'name email')
      .populate({
        path: 'show',
        populate: { path: 'movie', select: 'title' },
      })
      .sort({ createdAt: -1 });

    return res.json(bookings);
  } catch (error) {
    next(error);
  }
};

exports.manageMovieCatalog = async (req, res, next) => {
  try {
    const { action, movieId, payload = {} } = req.body;

    if (!action) {
      return res.status(400).json({ message: 'Action is required' });
    }

    switch (action) {
      case 'create': {
        const created = await Movie.create(payload);
        return res.status(201).json(created);
      }
      case 'update': {
        if (!movieId) {
          return res.status(400).json({ message: 'movieId is required for update' });
        }
        const updated = await Movie.findByIdAndUpdate(movieId, payload, { new: true });
        if (!updated) {
          return res.status(404).json({ message: 'Movie not found' });
        }
        return res.json(updated);
      }
      case 'delete': {
        if (!movieId) {
          return res.status(400).json({ message: 'movieId is required for delete' });
        }
        const deleted = await Movie.findByIdAndDelete(movieId);
        if (!deleted) {
          return res.status(404).json({ message: 'Movie not found' });
        }
        return res.json({ message: 'Movie deleted' });
      }
      case 'list': {
        const movies = await Movie.find().sort({ createdAt: -1 });
        return res.json(movies);
      }
      default:
        return res.status(400).json({ message: 'Unsupported action' });
    }
  } catch (error) {
    next(error);
  }
};

