const { validationResult } = require('express-validator');
const mongoose = require('mongoose');
const Booking = require('../models/Booking');
const Show = require('../models/Show');

exports.createBooking = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const session = await mongoose.startSession();
  try {
    const { showId, seats } = req.body;

    const sanitizedSeats = seats.map(String);
    const dedupe = new Set();
    let duplicateSeat = null;
    sanitizedSeats.forEach((seat) => {
      if (dedupe.has(seat)) {
        duplicateSeat = seat;
      }
      dedupe.add(seat);
    });

    if (duplicateSeat) {
      session.endSession();
      return res.status(400).json({ message: 'Duplicate seats selected' });
    }

    session.startTransaction();
    const show = await Show.findById(showId).session(session);
    if (!show) {
      await session.abortTransaction();
      session.endSession();
      return res.status(404).json({ message: 'Show not found' });
    }

    const alreadyBooked = sanitizedSeats.filter((seat) => show.bookedSeats.includes(seat));
    if (alreadyBooked.length > 0) {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({ message: 'Seats already booked', seats: alreadyBooked });
    }

    if (show.bookedSeats.length + sanitizedSeats.length > show.totalSeats) {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({ message: 'Not enough seats remaining' });
    }

    show.bookedSeats = [...show.bookedSeats, ...sanitizedSeats];
    await show.save({ session });

    const totalAmount = sanitizedSeats.length * show.ticketPrice;

    const [booking] = await Booking.create(
      [
        {
          user: req.user._id,
          show: show._id,
          seats: sanitizedSeats,
          totalAmount,
        },
      ],
      { session }
    );

    await session.commitTransaction();
    session.endSession();

    const populatedBooking = await booking.populate({
      path: 'show',
      populate: { path: 'movie' },
    });

    return res.status(201).json(populatedBooking);
  } catch (error) {
    if (session.inTransaction()) {
      await session.abortTransaction();
    }
    session.endSession();
    next(error);
  }
};

exports.getBookingById = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id).populate({
      path: 'show',
      populate: { path: 'movie' },
    });

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    const isOwner = booking.user.equals(req.user._id);
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to view this booking' });
    }

    return res.json(booking);
  } catch (error) {
    next(error);
  }
};

exports.cancelBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    const isOwner = booking.user.equals(req.user._id);
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to cancel this booking' });
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({ message: 'Booking already cancelled' });
    }

    booking.status = 'cancelled';
    await booking.save();

    await Show.findByIdAndUpdate(booking.show, {
      $pull: { bookedSeats: { $in: booking.seats } },
    });

    return res.json({ message: 'Booking cancelled' });
  } catch (error) {
    next(error);
  }
};

