const express = require('express');
const { getShowsForMovie, getShowSeats } = require('../controllers/showController');

const router = express.Router();

router.get('/movie/:movieId', getShowsForMovie);
router.get('/:showId/seats', getShowSeats);

module.exports = router;

