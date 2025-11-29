const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { validate } = require('../middleware/validation.middleware');
const { authenticate } = require('../middleware/auth.middleware');
const {
    getBalance,
    addFunds,
    deductFunds,
    getTransactions,
    splitFare
} = require('../controllers/wallet.controller');

// Validation rules
const addFundsValidation = [
    body('amount').isFloat({ min: 1 }).withMessage('Amount must be greater than 0')
];

const deductFundsValidation = [
    body('amount').isFloat({ min: 1 }).withMessage('Amount must be greater than 0'),
    body('description').optional().isString()
];

const splitFareValidation = [
    body('rideId').notEmpty().withMessage('Ride ID is required'),
    body('totalFare').isFloat({ min: 1 }).withMessage('Total fare must be greater than 0'),
    body('participantIds').isArray({ min: 1 }).withMessage('At least one participant required')
];

// Routes
router.get('/balance', authenticate, getBalance);
router.post('/add-funds', authenticate, addFundsValidation, validate, addFunds);
router.post('/deduct', authenticate, deductFundsValidation, validate, deductFunds);
router.get('/transactions', authenticate, getTransactions);
router.post('/split-fare', authenticate, splitFareValidation, validate, splitFare);

module.exports = router;
