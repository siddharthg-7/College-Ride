const { getDB } = require('../config/firebase.config');

/**
 * Get wallet balance
 * GET /api/wallet/balance
 */
const getBalance = async (req, res) => {
    try {
        const userId = req.user.userId;
        const db = getDB();

        const userDoc = await db.collection('users').doc(userId).get();
        const userData = userDoc.data();

        res.status(200).json({
            success: true,
            data: {
                balance: userData.walletBalance || 0,
                currency: 'INR'
            }
        });
    } catch (error) {
        console.error('Get balance error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching wallet balance'
        });
    }
};

/**
 * Add funds to wallet
 * POST /api/wallet/add-funds
 */
const addFunds = async (req, res) => {
    try {
        const { amount } = req.body;
        const userId = req.user.userId;
        const db = getDB();

        // In MVP, we're using a simplified credit system
        // In production, integrate with payment gateway (Razorpay/Paytm)

        const userRef = db.collection('users').doc(userId);
        const userDoc = await userRef.get();
        const currentBalance = userDoc.data().walletBalance || 0;

        const newBalance = currentBalance + parseFloat(amount);

        // Update balance
        await userRef.update({
            walletBalance: newBalance,
            updatedAt: new Date().toISOString()
        });

        // Create transaction record
        const transactionRef = db.collection('wallet_transactions').doc();
        await transactionRef.set({
            transactionId: transactionRef.id,
            userId,
            amount: parseFloat(amount),
            type: 'credit',
            status: 'completed',
            description: 'Funds added to wallet',
            createdAt: new Date().toISOString()
        });

        res.status(200).json({
            success: true,
            message: 'Funds added successfully',
            data: {
                newBalance,
                amount: parseFloat(amount)
            }
        });
    } catch (error) {
        console.error('Add funds error:', error);
        res.status(500).json({
            success: false,
            message: 'Error adding funds'
        });
    }
};

/**
 * Deduct amount from wallet (for ride payment)
 * POST /api/wallet/deduct
 */
const deductFunds = async (req, res) => {
    try {
        const { amount, rideId, description } = req.body;
        const userId = req.user.userId;
        const db = getDB();

        const userRef = db.collection('users').doc(userId);
        const userDoc = await userRef.get();
        const currentBalance = userDoc.data().walletBalance || 0;

        // Check sufficient balance
        if (currentBalance < parseFloat(amount)) {
            return res.status(400).json({
                success: false,
                message: 'Insufficient wallet balance'
            });
        }

        const newBalance = currentBalance - parseFloat(amount);

        // Update balance
        await userRef.update({
            walletBalance: newBalance,
            updatedAt: new Date().toISOString()
        });

        // Create transaction record
        const transactionRef = db.collection('wallet_transactions').doc();
        await transactionRef.set({
            transactionId: transactionRef.id,
            userId,
            amount: parseFloat(amount),
            type: 'debit',
            rideId: rideId || null,
            status: 'completed',
            description: description || 'Ride payment',
            createdAt: new Date().toISOString()
        });

        res.status(200).json({
            success: true,
            message: 'Payment successful',
            data: {
                newBalance,
                amount: parseFloat(amount)
            }
        });
    } catch (error) {
        console.error('Deduct funds error:', error);
        res.status(500).json({
            success: false,
            message: 'Error processing payment'
        });
    }
};

/**
 * Get transaction history
 * GET /api/wallet/transactions
 */
const getTransactions = async (req, res) => {
    try {
        const userId = req.user.userId;
        const { limit = 20 } = req.query;
        const db = getDB();

        const transactionsSnapshot = await db.collection('wallet_transactions')
            .where('userId', '==', userId)
            .orderBy('createdAt', 'desc')
            .limit(parseInt(limit))
            .get();

        const transactions = transactionsSnapshot.docs.map(doc => doc.data());

        res.status(200).json({
            success: true,
            data: transactions
        });
    } catch (error) {
        console.error('Get transactions error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching transactions'
        });
    }
};

/**
 * Split fare among ride participants
 * POST /api/wallet/split-fare
 */
const splitFare = async (req, res) => {
    try {
        const { rideId, totalFare, participantIds } = req.body;
        const db = getDB();

        const farePerPerson = totalFare / participantIds.length;

        // Process payment for each participant
        const promises = participantIds.map(async (participantId) => {
            const userRef = db.collection('users').doc(participantId);
            const userDoc = await userRef.get();
            const currentBalance = userDoc.data().walletBalance || 0;

            if (currentBalance < farePerPerson) {
                throw new Error(`Insufficient balance for user ${participantId}`);
            }

            const newBalance = currentBalance - farePerPerson;

            await userRef.update({
                walletBalance: newBalance,
                updatedAt: new Date().toISOString()
            });

            // Create transaction
            const transactionRef = db.collection('wallet_transactions').doc();
            await transactionRef.set({
                transactionId: transactionRef.id,
                userId: participantId,
                amount: farePerPerson,
                type: 'debit',
                rideId,
                status: 'completed',
                description: 'Ride fare split',
                createdAt: new Date().toISOString()
            });
        });

        await Promise.all(promises);

        res.status(200).json({
            success: true,
            message: 'Fare split successfully',
            data: {
                farePerPerson,
                totalParticipants: participantIds.length
            }
        });
    } catch (error) {
        console.error('Split fare error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Error splitting fare'
        });
    }
};

module.exports = {
    getBalance,
    addFunds,
    deductFunds,
    getTransactions,
    splitFare
};
