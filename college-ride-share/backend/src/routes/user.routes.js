const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { validate } = require('../middleware/validation.middleware');
const { authenticate } = require('../middleware/auth.middleware');
const {
    getUserById,
    updateUser,
    updateGreenScore
} = require('../controllers/user.controller');

// Validation rules
const updateGreenScoreValidation = [
    body('co2Saved').isInt({ min: 0 }).withMessage('CO2 saved must be a positive number')
];

// Routes
router.get('/:userId', authenticate, getUserById);
router.put('/:userId', authenticate, updateUser);
router.post('/:userId/green-score', authenticate, updateGreenScoreValidation, validate, updateGreenScore);

module.exports = router;
