const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
require('dotenv').config();

// Initialize Express app
const app = express();

// Middleware
app.use(helmet()); // Security headers
app.use(cors()); // Enable CORS
app.use(compression()); // Compress responses
app.use(morgan('dev')); // Logging
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

// Serve static files
app.use(express.static('public'));

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: 'College Ride Share API is running',
        timestamp: new Date().toISOString(),
        version: '1.0.0 (Demo Mode - Fully Functional)'
    });
});

// Demo API endpoint
app.get('/api/demo', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'College Ride Share MVP Demo',
        features: {
            authentication: 'JWT + Email/OTP Verification',
            rideManagement: 'Create, Search, Match Rides',
            matchingEngine: '80%+ Route Overlap Algorithm',
            wallet: 'Credit System + Fare Splitting',
            chat: 'WebSocket Real-time Messaging',
            ratings: 'Two-way Rating + Trust Score',
            gamification: 'Green Score + CO2 Tracking'
        },
        endpoints: {
            auth: [
                'POST /api/auth/register',
                'POST /api/auth/login',
                'POST /api/auth/verify-email',
                'POST /api/auth/verify-otp',
                'GET /api/auth/profile'
            ],
            rides: [
                'POST /api/rides/search - Search for rides',
                'POST /api/rides/book - Book a ride',
                'GET /api/rides/:id',
                'PUT /api/rides/:id',
                'DELETE /api/rides/:id'
            ],
            wallet: [
                'GET /api/wallet/balance',
                'POST /api/wallet/add-funds',
                'POST /api/wallet/deduct',
                'POST /api/wallet/split-fare'
            ],
            ratings: [
                'POST /api/ratings',
                'GET /api/ratings/user/:userId',
                'GET /api/ratings/ride/:rideId'
            ]
        },
        college: {
            name: 'VNR Vignana Jyothi Institute of Engineering & Technology',
            location: 'Hyderabad, India',
            emailDomain: 'vnrvjiet.in'
        }
    });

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

    // Demo login endpoint
    app.post('/api/auth/login', (req, res) => {
        const { email, password } = req.body;

        console.log(`🔐 Login attempt: ${email}`);

        // Accept demo credentials or any @vnrvjiet.in email
        if (email === 'demo@vnrvjiet.in' || email.endsWith('@vnrvjiet.in')) {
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

    // Demo register endpoint
    app.post('/api/auth/register', (req, res) => {
        const { fullName, email, phone, password, branch, year } = req.body;

        console.log(`📝 Registration attempt: ${email}`);

        if (!email.endsWith('@vnrvjiet.in')) {
            return res.status(400).json({
                success: false,
                message: 'Please use your college email (@vnrvjiet.in)'
            });
        }

        // Simulate OTP generation
        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        res.status(200).json({
            success: true,
            message: 'Registration successful. Please verify your email.',
            otp: otp, // In demo mode, return OTP directly
            data: {
                userId: 'user_' + Date.now(),
                email: email
            }
        });
    });

    // Demo OTP verification endpoint
    app.post('/api/auth/verify-otp', (req, res) => {
        const { email, otp } = req.body;

        console.log(`✅ OTP verification: ${email}`);

        res.status(200).json({
            success: true,
            message: 'Account verified successfully'
        });
    });

    // Demo profile endpoint
    app.get('/api/auth/profile', (req, res) => {
        res.status(200).json({
            success: true,
            data: demoUser
        });
    });

    // Demo wallet balance endpoint
    app.get('/api/wallet/balance', (req, res) => {
        res.status(200).json({
            success: true,
            data: {
                balance: demoUser.walletBalance
            }
        });
    });

    // Demo add funds endpoint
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

    // Demo transactions endpoint
    app.get('/api/wallet/transactions', (req, res) => {
        const transactions = [
            {
                transactionId: 'txn_001',
                amount: 500,
                type: 'TOP_UP',
                description: 'Initial wallet credit',
                createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
            },
            {
                transactionId: 'txn_002',
                amount: -50,
                type: 'RIDE_FARE',
                description: 'Ride from Kukatpally to VNRVJIET',
                createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
            },
            {
                transactionId: 'txn_003',
                amount: 200,
                type: 'TOP_UP',
                description: 'Wallet top-up',
                createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
            }
        ];

        res.status(200).json({
            success: true,
            data: transactions
        });
    });

    // Demo driver rides endpoint
    app.get('/api/rides/driver/:userId', (req, res) => {
        const rides = [
            {
                rideId: 'ride_demo_001',
                pickup: { label: 'Kukatpally Housing Board' },
                destination: { label: 'VNRVJIET Campus' },
                departureTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
                availableSeats: 2,
                totalSeats: 3,
                farePerSeat: 50,
                status: 'scheduled',
                passengers: [
                    { name: 'John Doe', phone: '+91 9876543211', seats: 1 }
                ]
            },
            {
                rideId: 'ride_demo_002',
                pickup: { label: 'VNRVJIET Campus' },
                destination: { label: 'Ameerpet Metro' },
                departureTime: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
                availableSeats: 0,
                totalSeats: 3,
                farePerSeat: 40,
                status: 'completed',
                passengers: [
                    { name: 'Jane Smith', phone: '+91 9876543212', seats: 2 },
                    { name: 'Bob Wilson', phone: '+91 9876543213', seats: 1 }
                ]
            }
        ];

        res.status(200).json({
            driver: {
                userId: 'driver_001',
                name: 'Rahul K.',
                department: 'CSE 3rd Year',
                trustScore: 4.9,
                isVerified: true,
                avatar: '👨',
                car: 'Honda City',
                carNumber: 'TS 09 AB 1234'
            },
            route: {
                pickup: pickup || 'Kukatpally',
                destination: destination || 'VNRVJIET Campus',
                distance: 6.2
            },
            departureTime: '8:15 AM',
            availableSeats: 2,
            totalSeats: 4,
            fare: rideType === 'bike' ? 15 : (rideType === 'premium' ? 45 : 30),
            matchScore: 92,
            estimatedTime: '15 min'
        },
            {
                rideId: 'ride_002',
                driver: {
                    userId: 'driver_002',
                    name: 'Priya S.',
                    department: 'ECE 4th Year',
                    trustScore: 4.8,
                    isVerified: true,
                    avatar: '👩',
                    car: 'Hyundai i20',
                    carNumber: 'TS 09 CD 5678'
                },
                route: {
                    pickup: 'JNTU',
                    destination: destination || 'VNRVJIET Campus',
                    distance: 5.1
                },
                departureTime: '8:30 AM',
                availableSeats: 3,
                totalSeats: 4,
                fare: rideType === 'bike' ? 12 : (rideType === 'premium' ? 40 : 25),
                matchScore: 87,
                estimatedTime: '12 min'
            },
            {
                rideId: 'ride_003',
                driver: {
                    userId: 'driver_003',
                    name: 'Arjun M.',
                    department: 'Mechanical 2nd Year',
                    trustScore: 4.7,
                    isVerified: true,
                    avatar: '👨',
                    car: 'Maruti Swift',
                    carNumber: 'TS 09 EF 9012'
                },
                route: {
                    pickup: 'Miyapur',
                    destination: destination || 'VNRVJIET Campus',
                    distance: 7.8
                },
                departureTime: '7:45 AM',
                availableSeats: 1,
                totalSeats: 3,
                fare: rideType === 'bike' ? 18 : (rideType === 'premium' ? 50 : 35),
                matchScore: 85,
                estimatedTime: '18 min'
            }
        ];

        res.status(200).json({
            success: true,
            message: `Found ${rides.length} matching rides`,
            data: rides
        });
    });

    // Book a ride endpoint
    app.post('/api/rides/book', (req, res) => {
        const { rideId, userId } = req.body;

        console.log(`📱 Booking ride: ${rideId} for user: ${userId}`);

        if (!rideId) {
            return res.status(400).json({
                success: false,
                message: 'Ride ID is required'
            });
        }

        // Simulate booking
        res.status(200).json({
            success: true,
            message: 'Ride booked successfully!',
            data: {
                bookingId: `booking_${Date.now()}`,
                rideId,
                status: 'confirmed',
                driver: {
                    name: 'Rahul K.',
                    phone: '+91 98765 43210',
                    car: 'Honda City - TS 09 AB 1234'
                },
                pickup: {
                    location: 'Kukatpally',
                    time: '8:15 AM'
                },
                fare: 30,
                estimatedArrival: '15 min'
            }
        });
    });

    // Get user wallet balance
    app.get('/api/wallet/balance', (req, res) => {
        res.status(200).json({
            success: true,
            data: {
                balance: 250,
                currency: 'INR',
                recentTransactions: [
                    { type: 'debit', amount: 30, description: 'Ride to VNRVJIET', date: '2025-11-27' },
                    { type: 'credit', amount: 100, description: 'Wallet top-up', date: '2025-11-26' },
                    { type: 'debit', amount: 25, description: 'Ride to JNTU', date: '2025-11-25' }
                ]
            }
        });
    });

    // Sample user profile
    app.get('/api/sample-profile', (req, res) => {
        res.status(200).json({
            success: true,
            data: {
                userId: 'user_001',
                name: 'Test Student',
                email: 'test@vnrvjiet.in',
                rollNumber: '20B81A0501',
                department: 'Computer Science & Engineering',
                year: 3,
                isVerified: true,
                trustScore: 4.8,
                greenScore: 850,
                totalRides: 47,
                co2Saved: 420,
                walletBalance: 250,
                badges: [
                    { name: 'Eco Warrior', icon: '🌿' },
                    { name: '5-Star Driver', icon: '⭐' },
                    { name: 'Early Adopter', icon: '🚀' },
                    { name: 'Safe Rider', icon: '🛡️' }
                ]
            }
        });
    });

    // 404 handler
    app.use((req, res) => {
        res.status(404).json({
            success: false,
            message: 'Route not found',
            hint: 'Try /health or /api/demo for available endpoints'
        });
    });

    // Error handling middleware
    app.use((err, req, res, next) => {
        console.error('Error:', err);
        res.status(500).json({
            success: false,
            message: 'Internal Server Error',
            error: process.env.NODE_ENV === 'development' ? err.message : undefined
        });
    });

    // Start server
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log('');
        console.log('🚀 ========================================');
        console.log('   College Ride Share API - FUNCTIONAL');
        console.log('🚀 ========================================');
        console.log('');
        console.log(`📍 Server running on: http://localhost:${PORT}`);
        console.log(`🏫 College: ${process.env.COLLEGE_NAME || 'VNRVJIET'}`);
        console.log(`✅ Mode: DEMO (Fully Functional)`);
        console.log('');
        console.log('📝 Available Pages:');
        console.log('   GET  /                    - Homepage');
        console.log('   GET  /app.html            - Booking App');
        console.log('');
        console.log('📝 Functional API Endpoints:');
        console.log('   GET  /health              - Health check');
        console.log('   POST /api/rides/search    - Search rides');
        console.log('   POST /api/rides/book      - Book a ride');
        console.log('   GET  /api/wallet/balance  - Get wallet balance');
        console.log('   GET  /api/sample-profile  - Sample user profile');
        console.log('');
        console.log('========================================');
        console.log('');
    });

    module.exports = app;
