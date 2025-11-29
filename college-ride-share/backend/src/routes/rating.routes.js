const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { validate } = require('../middleware/validation.middleware');
const { authenticate } = require('../middleware/auth.middleware');
const {
    submitRating,
    getUserRatings,
    getRideRatings
} = require('../controllers/rating.controller');

// Validation rules
const submitRatingValidation = [
    body('rideId').notEmpty().withMessage('Ride ID is required'),
    body('ratedUserId').notEmpty().withMessage('Rated user ID is required'),
    body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
    body('comment').optional().isString()
];

// Routes
router.post('/', authenticate, submitRatingValidation, validate, submitRating);
router.get('/user/:userId', authenticate, getUserRatings);
router.get('/ride/:rideId', authenticate, getRideRatings);

module.exports = router;
