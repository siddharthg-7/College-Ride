const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Simple auth server for demo
const app = express();

// CORS configuration - allow all origins for demo
app.use(cors({
    origin: true,
    credentials: true
}));
app.use(express.json());

// Demo user data
const demoUser = {
    userId: 'demo_user_001',
    fullName: 'Demo Student',
    email: 'demo@vnrvjiet.in',
    phone: '+91 9876543210',
    branch: 'CSE',
    year: 3,
    emailVerified: true,
    phoneVerified: true,
    verifiedBadge: true,
    trustScore: 4.5,
    greenScore: 125,
    totalRidesAsDriver: 15,
    totalRidesAsRider: 23,
    walletBalance: 500,
    profilePictureUrl: null
};

// Login endpoint
app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;

    console.log(`🔐 Login attempt: ${email}`);

    if (email && email.endsWith('@vnrvjiet.in')) {
        res.status(200).json({
            success: true,
            message: 'Login successful',
            data: {
                user: demoUser,
                token: 'demo_access_token_' + Date.now(),
                refreshToken: 'demo_refresh_token_' + Date.now()
            }
        });
    } else {
        res.status(401).json({
            success: false,
            message: 'Invalid credentials or email domain'
        });
    }
});

// Profile endpoint
app.get('/api/auth/profile', (req, res) => {
    res.status(200).json({
        success: true,
        data: demoUser
    });
});

// Wallet balance
app.get('/api/wallet/balance', (req, res) => {
    res.status(200).json({
        success: true,
        data: { balance: demoUser.walletBalance }
    });
});

// Add funds
app.post('/api/wallet/add-funds', (req, res) => {
    const { amount } = req.body;
    demoUser.walletBalance += amount;

    res.status(200).json({
        success: true,
        message: `Added ₹${amount} to wallet`,
        data: {
            balance: demoUser.walletBalance,
            transaction: {
                transactionId: 'txn_' + Date.now(),
                amount: amount,
                type: 'TOP_UP',
                description: 'Wallet top-up',
                createdAt: new Date().toISOString()
            }
        }
    });
});

// Transactions
app.get('/api/wallet/transactions', (req, res) => {
    res.status(200).json({
        success: true,
        data: [
            {
                transactionId: 'txn_001',
                amount: 500,
                type: 'TOP_UP',
                description: 'Initial wallet credit',
                createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
            }
        ]
    });
});

// Driver rides
app.get('/api/rides/driver/:userId', (req, res) => {
    res.status(200).json({
        success: true,
        data: [
            {
                rideId: 'ride_demo_001',
                pickup: { label: 'Kukatpally Housing Board' },
                destination: { label: 'VNRVJIET Campus' },
                departureTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
                availableSeats: 2,
                totalSeats: 3,
                farePerSeat: 50,
                status: 'scheduled',
                passengers: [{ name: 'John Doe', phone: '+91 9876543211', seats: 1 }]
            }
        ]
    });
});

// Create ride
app.post('/api/rides', (req, res) => {
    console.log(`🚗 Creating ride`);
    res.status(201).json({
        success: true,
        message: 'Ride created successfully',
        data: {
            rideId: 'ride_' + Date.now(),
            ...req.body,
            status: 'scheduled',
            passengers: []
        }
    });
});

// Search rides
app.post('/api/rides/search', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Found 0 matching rides',
        data: []
    });
});

// Health check
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: 'College Ride Share API is running (Simple Demo Mode)'
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log('');
    console.log('🚀 ========================================');
    console.log('   College Ride Share API - DEMO MODE');
    console.log('🚀 ========================================');
    console.log('');
    console.log(`📍 Server: http://localhost:${PORT}`);
    console.log(`✅ Login: demo@vnrvjiet.in (any password)`);
    console.log('');
    console.log('========================================');
    console.log('');
});

module.exports = app;
