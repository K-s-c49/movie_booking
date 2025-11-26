const express = require('express');
const { body } = require('express-validator');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');
const adminController = require('../controllers/adminController');
const movieController = require('../controllers/movieController');
const showController = require('../controllers/showController');

const validateRequest = require('../middleware/validate');

const router = express.Router();

// Apply auth + admin checks to all admin routes.
router.use(authMiddleware, adminMiddleware);

router.get('/stats', adminController.getStats);
router.get('/bookings', adminController.listBookings);

router.post(
  '/movies',
  [
    body('title').notEmpty(),
    body('description').notEmpty(),
    body('genre').notEmpty(),
    body('language').notEmpty(),
    body('duration').isInt({ min: 1 }),
    body('releaseDate').notEmpty(),
  ],
  validateRequest,
  movieController.createMovie
);

router.put('/movies/:id', movieController.updateMovie);
router.delete('/movies/:id', movieController.deleteMovie);
router.post('/movies/manage', adminController.manageMovieCatalog);

router.post(
  '/shows',
  [
    body('movie').notEmpty(),
    body('theatreName').notEmpty(),
    body('screen').notEmpty(),
    body('showDate').notEmpty(),
    body('showTime').notEmpty(),
    body('ticketPrice').isNumeric(),
    body('totalSeats').isInt({ min: 1 }),
  ],
  validateRequest,
  showController.createShow
);

router.put('/shows/:id', showController.updateShow);
router.delete('/shows/:id', showController.deleteShow);

module.exports = router;

