const { getDB } = require('../config/firebase.config');

/**
 * Submit a rating
 * POST /api/ratings
 */
const submitRating = async (req, res) => {
    try {
        const { rideId, ratedUserId, rating, comment } = req.body;
        const raterUserId = req.user.userId;
        const db = getDB();

        // Validate rating value
        if (rating < 1 || rating > 5) {
            return res.status(400).json({
                success: false,
                message: 'Rating must be between 1 and 5'
            });
        }

        // Check if user already rated this person for this ride
        const existingRating = await db.collection('ratings')
            .where('rideId', '==', rideId)
            .where('raterUserId', '==', raterUserId)
            .where('ratedUserId', '==', ratedUserId)
            .get();

        if (!existingRating.empty) {
            return res.status(400).json({
                success: false,
                message: 'You have already rated this user for this ride'
            });
        }

        // Create rating
        const ratingRef = db.collection('ratings').doc();
        await ratingRef.set({
            ratingId: ratingRef.id,
            rideId,
            raterUserId,
            ratedUserId,
            rating: parseInt(rating),
            comment: comment || '',
            createdAt: new Date().toISOString()
        });

        // Update user's trust score
        await updateTrustScore(ratedUserId);

        res.status(201).json({
            success: true,
            message: 'Rating submitted successfully'
        });
    } catch (error) {
        console.error('Submit rating error:', error);
        res.status(500).json({
            success: false,
            message: 'Error submitting rating'
        });
    }
};

/**
 * Get ratings for a user
 * GET /api/ratings/user/:userId
 */
const getUserRatings = async (req, res) => {
    try {
        const { userId } = req.params;
        const { limit = 10 } = req.query;
        const db = getDB();

        const ratingsSnapshot = await db.collection('ratings')
            .where('ratedUserId', '==', userId)
            .orderBy('createdAt', 'desc')
            .limit(parseInt(limit))
            .get();

        const ratings = [];

        for (const doc of ratingsSnapshot.docs) {
            const ratingData = doc.data();

            // Get rater info
            const raterDoc = await db.collection('users').doc(ratingData.raterUserId).get();
            const raterData = raterDoc.data();

            ratings.push({
                ...ratingData,
                rater: {
                    userId: raterData.userId,
                    name: raterData.name,
                    department: raterData.department,
                    year: raterData.year
                }
            });
        }

        res.status(200).json({
            success: true,
            data: ratings
        });
    } catch (error) {
        console.error('Get ratings error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching ratings'
        });
    }
};

/**
 * Get ratings for a specific ride
 * GET /api/ratings/ride/:rideId
 */
const getRideRatings = async (req, res) => {
    try {
        const { rideId } = req.params;
        const db = getDB();

        const ratingsSnapshot = await db.collection('ratings')
            .where('rideId', '==', rideId)
            .get();

        const ratings = ratingsSnapshot.docs.map(doc => doc.data());

        res.status(200).json({
            success: true,
            data: ratings
        });
    } catch (error) {
        console.error('Get ride ratings error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching ride ratings'
        });
    }
};

/**
 * Update user's trust score based on ratings
 */
const updateTrustScore = async (userId) => {
    try {
        const db = getDB();

        // Get all ratings for this user
        const ratingsSnapshot = await db.collection('ratings')
            .where('ratedUserId', '==', userId)
            .get();

        if (ratingsSnapshot.empty) {
            return;
        }

        // Calculate average rating
        let totalRating = 0;
        let count = 0;

        ratingsSnapshot.forEach(doc => {
            totalRating += doc.data().rating;
            count++;
        });

        const trustScore = (totalRating / count).toFixed(1);

        // Update user's trust score
        await db.collection('users').doc(userId).update({
            trustScore: parseFloat(trustScore),
            totalRatings: count,
            updatedAt: new Date().toISOString()
        });

        console.log(`Updated trust score for user ${userId}: ${trustScore}`);
    } catch (error) {
        console.error('Update trust score error:', error);
    }
};

module.exports = {
    submitRating,
    getUserRatings,
    getRideRatings
};
