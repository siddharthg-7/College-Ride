const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { getDB } = require('../config/firebase.config');
const { sendOTP, verifyOTP } = require('../utils/otp.util');
const { sendVerificationEmail } = require('../utils/email.util');
const { generateToken, generateRefreshToken } = require('../utils/jwt.util');

/**
 * Register a new student
 * POST /api/auth/register
 */
const register = async (req, res) => {
    try {
        const { email, password, name, rollNumber, department, year, phone } = req.body;

        // Validate college email domain
        const emailDomain = email.split('@')[1];
        if (emailDomain !== process.env.COLLEGE_EMAIL_DOMAIN) {
            return res.status(400).json({
                success: false,
                message: `Only ${process.env.COLLEGE_EMAIL_DOMAIN} email addresses are allowed`
            });
        }

        const db = getDB();

        // Check if user already exists
        const existingUserByEmail = await db.collection('users')
            .where('email', '==', email)
            .get();

        if (!existingUserByEmail.empty) {
            return res.status(400).json({
                success: false,
                message: 'User with this email already exists'
            });
        }

        // Check if roll number already exists
        const existingUserByRoll = await db.collection('users')
            .where('rollNumber', '==', rollNumber)
            .get();

        if (!existingUserByRoll.empty) {
            return res.status(400).json({
                success: false,
                message: 'User with this roll number already exists'
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, parseInt(process.env.BCRYPT_ROUNDS));

        // Create user document
        const userRef = db.collection('users').doc();
        const userId = userRef.id;

        const userData = {
            userId,
            email,
            password: hashedPassword,
            name,
            rollNumber,
            department,
            year: parseInt(year),
            phone,
            isVerified: false,
            emailVerified: false,
            phoneVerified: false,
            trustScore: 0,
            greenScore: 0,
            totalRides: 0,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        await userRef.set(userData);

        // Send verification email
        await sendVerificationEmail(email, userId);

        res.status(201).json({
            success: true,
            message: 'Registration successful. Please verify your email.',
            data: {
                userId,
                email,
                name
            }
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({
            success: false,
            message: 'Error during registration',
            error: error.message
        });
    }
};

/**
 * Verify email with token
 * POST /api/auth/verify-email
 */
const verifyEmail = async (req, res) => {
    try {
        const { token } = req.body;

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const userId = decoded.userId;

        const db = getDB();
        const userRef = db.collection('users').doc(userId);

        await userRef.update({
            emailVerified: true,
            updatedAt: new Date().toISOString()
        });

        res.status(200).json({
            success: true,
            message: 'Email verified successfully'
        });
    } catch (error) {
        console.error('Email verification error:', error);
        res.status(400).json({
            success: false,
            message: 'Invalid or expired verification token'
        });
    }
};

/**
 * Send OTP for phone verification
 * POST /api/auth/send-otp
 */
const sendPhoneOTP = async (req, res) => {
    try {
        const { userId, phone } = req.body;

        const db = getDB();
        const userDoc = await db.collection('users').doc(userId).get();

        if (!userDoc.exists) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // Send OTP
        await sendOTP(phone);

        res.status(200).json({
            success: true,
            message: 'OTP sent successfully'
        });
    } catch (error) {
        console.error('Send OTP error:', error);
        res.status(500).json({
            success: false,
            message: 'Error sending OTP'
        });
    }
};

/**
 * Verify phone OTP
 * POST /api/auth/verify-otp
 */
const verifyPhoneOTP = async (req, res) => {
    try {
        const { userId, phone, otp } = req.body;

        // Verify OTP
        const isValid = await verifyOTP(phone, otp);

        if (!isValid) {
            return res.status(400).json({
                success: false,
                message: 'Invalid OTP'
            });
        }

        const db = getDB();
        const userRef = db.collection('users').doc(userId);

        await userRef.update({
            phoneVerified: true,
            isVerified: true, // User is fully verified
            updatedAt: new Date().toISOString()
        });

        res.status(200).json({
            success: true,
            message: 'Phone verified successfully. Account is now active.'
        });
    } catch (error) {
        console.error('OTP verification error:', error);
        res.status(500).json({
            success: false,
            message: 'Error verifying OTP'
        });
    }
};

/**
 * Login user
 * POST /api/auth/login
 */
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const db = getDB();

        // Find user by email
        const userSnapshot = await db.collection('users')
            .where('email', '==', email)
            .limit(1)
            .get();

        if (userSnapshot.empty) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        const userDoc = userSnapshot.docs[0];
        const userData = userDoc.data();

        // Verify password
        const isPasswordValid = await bcrypt.compare(password, userData.password);

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        // Generate tokens
        const token = generateToken(userData.userId);
        const refreshToken = generateRefreshToken(userData.userId);

        // Remove password from response
        delete userData.password;

        res.status(200).json({
            success: true,
            message: 'Login successful',
            data: {
                user: userData,
                token,
                refreshToken
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            success: false,
            message: 'Error during login'
        });
    }
};

/**
 * Get current user profile
 * GET /api/auth/profile
 */
const getProfile = async (req, res) => {
    try {
        const userId = req.user.userId;
        const db = getDB();

        const userDoc = await db.collection('users').doc(userId).get();
        const userData = userDoc.data();

        // Remove password
        delete userData.password;

        res.status(200).json({
            success: true,
            data: userData
        });
    } catch (error) {
        console.error('Get profile error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching profile'
        });
    }
};

/**
 * Refresh JWT token
 * POST /api/auth/refresh
 */
const refreshToken = async (req, res) => {
    try {
        const { refreshToken } = req.body;

        if (!refreshToken) {
            return res.status(400).json({
                success: false,
                message: 'Refresh token required'
            });
        }

        // Verify refresh token
        const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

        // Generate new access token
        const newToken = generateToken(decoded.userId);

        res.status(200).json({
            success: true,
            data: {
                token: newToken
            }
        });
    } catch (error) {
        console.error('Refresh token error:', error);
        res.status(401).json({
            success: false,
            message: 'Invalid refresh token'
        });
    }
};

module.exports = {
    register,
    verifyEmail,
    sendPhoneOTP,
    verifyPhoneOTP,
    login,
    getProfile,
    refreshToken
};
