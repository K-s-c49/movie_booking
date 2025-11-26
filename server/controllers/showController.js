const Show = require('../models/Show');

exports.getShowsForMovie = async (req, res, next) => {
  try {
    const shows = await Show.find({
      movie: req.params.movieId,
      showDate: { $gte: new Date() },
    })
      .populate('movie', 'title posterUrl duration')
      .sort({ showDate: 1 });

    return res.json(shows);
  } catch (error) {
    next(error);
  }
};

exports.getShowSeats = async (req, res, next) => {
  try {
    const show = await Show.findById(req.params.showId)
      .select('totalSeats bookedSeats ticketPrice movie theatreName showTime showDate screen')
      .populate('movie', 'title posterUrl duration');
    if (!show) {
      return res.status(404).json({ message: 'Show not found' });
    }
    return res.json(show);
  } catch (error) {
    next(error);
  }
};

exports.createShow = async (req, res, next) => {
  try {
    const show = await Show.create(req.body);
    return res.status(201).json(show);
  } catch (error) {
    next(error);
  }
};

exports.updateShow = async (req, res, next) => {
  try {
    const show = await Show.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!show) {
      return res.status(404).json({ message: 'Show not found' });
    }
    return res.json(show);
  } catch (error) {
    next(error);
  }
};

exports.deleteShow = async (req, res, next) => {
  try {
    const show = await Show.findByIdAndDelete(req.params.id);
    if (!show) {
      return res.status(404).json({ message: 'Show not found' });
    }
    return res.json({ message: 'Show deleted' });
  } catch (error) {
    next(error);
  }
};

