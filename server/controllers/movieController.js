const Movie = require('../models/Movie');
const Show = require('../models/Show');

exports.listMovies = async (req, res, next) => {
  try {
    const { search, genre, language } = req.query;
    const filter = {};

    if (search) {
      filter.title = { $regex: search, $options: 'i' };
    }
    if (genre) {
      filter.genre = genre;
    }
    if (language) {
      filter.language = language;
    }

    const movies = await Movie.find(filter).sort({ createdAt: -1 });
    return res.json(movies);
  } catch (error) {
    next(error);
  }
};

exports.getMovieById = async (req, res, next) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    const shows = await Show.find({
      movie: movie._id,
      showDate: { $gte: new Date() },
    }).sort({ showDate: 1 });

    return res.json({ movie, shows });
  } catch (error) {
    next(error);
  }
};

exports.createMovie = async (req, res, next) => {
  try {
    const movie = await Movie.create(req.body);
    return res.status(201).json(movie);
  } catch (error) {
    next(error);
  }
};

exports.updateMovie = async (req, res, next) => {
  try {
    const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }
    return res.json(movie);
  } catch (error) {
    next(error);
  }
};

exports.deleteMovie = async (req, res, next) => {
  try {
    const movie = await Movie.findByIdAndDelete(req.params.id);
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }
    return res.json({ message: 'Movie deleted' });
  } catch (error) {
    next(error);
  }
};

