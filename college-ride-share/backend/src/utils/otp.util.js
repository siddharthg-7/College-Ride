const twilio = require('twilio');

const client = twilio(
    process.env.TWILIO_ACCOUNT_SID,
    process.env.TWILIO_AUTH_TOKEN
);

// In-memory OTP storage (use Redis in production)
const otpStore = new Map();

/**
 * Generate random 6-digit OTP
 */
const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};

/**
 * Send OTP via SMS
 */
const sendOTP = async (phone) => {
    try {
        const otp = generateOTP();

        // Store OTP with 5-minute expiry
        otpStore.set(phone, {
            otp,
            expiresAt: Date.now() + 5 * 60 * 1000
        });

        // Send SMS via Twilio
        await client.messages.create({
            body: `Your College Ride Share verification code is: ${otp}. Valid for 5 minutes.`,
            from: process.env.TWILIO_PHONE_NUMBER,
            to: phone
        });

        console.log(`OTP sent to ${phone}`);
        return true;
    } catch (error) {
        console.error('Error sending OTP:', error);
        throw error;
    }
};

/**
 * Verify OTP
 */
const verifyOTP = async (phone, otp) => {
    const stored = otpStore.get(phone);

    if (!stored) {
        return false;
    }

    // Check expiry
    if (Date.now() > stored.expiresAt) {
        otpStore.delete(phone);
        return false;
    }

    // Verify OTP
    if (stored.otp === otp) {
        otpStore.delete(phone);
        return true;
    }

    return false;
};

module.exports = {
    sendOTP,
    verifyOTP
};
