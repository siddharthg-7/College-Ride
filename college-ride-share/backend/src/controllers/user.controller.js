const { getDB } = require('../config/firebase.config');

/**
 * Get user profile by ID
 * GET /api/users/:userId
 */
const getUserById = async (req, res) => {
    try {
        const { userId } = req.params;
        const db = getDB();

        const userDoc = await db.collection('users').doc(userId).get();

        if (!userDoc.exists) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        const userData = userDoc.data();
        delete userData.password; // Remove password

        res.status(200).json({
            success: true,
            data: userData
        });
    } catch (error) {
        console.error('Get user error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching user'
        });
    }
};

/**
 * Update user profile
 * PUT /api/users/:userId
 */
const updateUser = async (req, res) => {
    try {
        const { userId } = req.params;
        const requestUserId = req.user.userId;

        // Users can only update their own profile
        if (userId !== requestUserId) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to update this profile'
            });
        }

        const db = getDB();
        const updates = {
            ...req.body,
            updatedAt: new Date().toISOString()
        };

        // Remove fields that shouldn't be updated directly
        delete updates.userId;
        delete updates.email;
        delete updates.rollNumber;
        delete updates.isVerified;
        delete updates.emailVerified;
        delete updates.phoneVerified;
        delete updates.trustScore;
        delete updates.greenScore;
        delete updates.password;

        await db.collection('users').doc(userId).update(updates);

        res.status(200).json({
            success: true,
            message: 'Profile updated successfully'
        });
    } catch (error) {
        console.error('Update user error:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating profile'
        });
    }
};

/**
 * Update green score after ride completion
 * POST /api/users/:userId/green-score
 */
const updateGreenScore = async (req, res) => {
    try {
        const { userId } = req.params;
        const { co2Saved } = req.body;
        const db = getDB();

        const userRef = db.collection('users').doc(userId);
        const userDoc = await userRef.get();
        const userData = userDoc.data();

        const currentGreenScore = userData.greenScore || 0;
        const newGreenScore = currentGreenScore + parseInt(co2Saved);

        await userRef.update({
            greenScore: newGreenScore,
            totalRides: (userData.totalRides || 0) + 1,
            updatedAt: new Date().toISOString()
        });

        res.status(200).json({
            success: true,
            message: 'Green score updated',
            data: {
                newGreenScore,
                co2Saved
            }
        });
    } catch (error) {
        console.error('Update green score error:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating green score'
        });
    }
};

module.exports = {
    getUserById,
    updateUser,
    updateGreenScore
};
