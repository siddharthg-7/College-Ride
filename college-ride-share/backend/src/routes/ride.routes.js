const express = require('express');
const router = express.Router();
const { body, query } = require('express-validator');
const { validate } = require('../middleware/validation.middleware');
const { authenticate } = require('../middleware/auth.middleware');
const {
    createRide,
    searchRides,
    getRideById,
    getDriverRides,
    updateRide,
    cancelRide
} = require('../controllers/ride.controller');

// Validation rules
const createRideValidation = [
    body('startLocation').notEmpty().withMessage('Start location is required'),
    body('startCoords.latitude').isFloat().withMessage('Valid start latitude required'),
    body('startCoords.longitude').isFloat().withMessage('Valid start longitude required'),
    body('destination').notEmpty().withMessage('Destination is required'),
    body('destCoords.latitude').isFloat().withMessage('Valid destination latitude required'),
    body('destCoords.longitude').isFloat().withMessage('Valid destination longitude required'),
    body('departureTime').isISO8601().withMessage('Valid departure time required'),
    body('availableSeats').isInt({ min: 1, max: 6 }).withMessage('Available seats must be between 1 and 6')
];

const searchRidesValidation = [
    query('startLat').isFloat().withMessage('Valid start latitude required'),
    query('startLng').isFloat().withMessage('Valid start longitude required'),
    query('destLat').isFloat().withMessage('Valid destination latitude required'),
    query('destLng').isFloat().withMessage('Valid destination longitude required'),
    query('departureTime').optional().isISO8601().withMessage('Valid departure time required')
];

// Routes
router.post('/', authenticate, createRideValidation, validate, createRide);
router.get('/search', authenticate, searchRidesValidation, validate, searchRides);
router.get('/driver/:userId', authenticate, getDriverRides);
router.get('/:id', authenticate, getRideById);
router.put('/:id', authenticate, updateRide);
router.delete('/:id', authenticate, cancelRide);

module.exports = router;
