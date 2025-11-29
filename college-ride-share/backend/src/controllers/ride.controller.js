const { getDB } = require('../config/firebase.config');
const { calculateMatchScore } = require('../services/matching/matching.service');

/**
 * Create a new ride
 * POST /api/rides
 */
const createRide = async (req, res) => {
    try {
        const {
            startLocation,
            startCoords,
            destination,
            destCoords,
            departureTime,
            availableSeats,
            farePerKm,
            isRecurring,
            recurrencePattern
        } = req.body;

        const driverId = req.user.userId;
        const db = getDB();

        // Calculate total fare based on distance
        const distance = calculateDistance(startCoords, destCoords);
        const totalFare = distance * (farePerKm || process.env.DEFAULT_FARE_PER_KM);

        const rideRef = db.collection('rides').doc();
        const rideId = rideRef.id;

        const rideData = {
            rideId,
            driverId,
            startLocation,
            startCoords: {
                latitude: startCoords.latitude,
                longitude: startCoords.longitude
            },
            destination,
            destCoords: {
                latitude: destCoords.latitude,
                longitude: destCoords.longitude
            },
            departureTime: new Date(departureTime).toISOString(),
            availableSeats: parseInt(availableSeats),
            totalSeats: parseInt(availableSeats),
            farePerKm: farePerKm || parseFloat(process.env.DEFAULT_FARE_PER_KM),
            totalFare,
            distance,
            status: 'active',
            isRecurring: isRecurring || false,
            recurrencePattern: recurrencePattern || null,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        await rideRef.set(rideData);

        res.status(201).json({
            success: true,
            message: 'Ride created successfully',
            data: rideData
        });
    } catch (error) {
        console.error('Create ride error:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating ride'
        });
    }
};

/**
 * Search for available rides
 * GET /api/rides/search
 */
const searchRides = async (req, res) => {
    try {
        const { startLat, startLng, destLat, destLng, departureTime } = req.query;
        const userId = req.user.userId;
        const db = getDB();

        // Get all active rides
        const ridesSnapshot = await db.collection('rides')
            .where('status', '==', 'active')
            .where('availableSeats', '>', 0)
            .get();

        const rides = [];
        const userCoords = {
            latitude: parseFloat(startLat),
            longitude: parseFloat(startLng)
        };
        const userDestCoords = {
            latitude: parseFloat(destLat),
            longitude: parseFloat(destLng)
        };

        for (const doc of ridesSnapshot.docs) {
            const rideData = doc.data();

            // Don't show own rides
            if (rideData.driverId === userId) continue;

            // Calculate match score
            const matchScore = await calculateMatchScore(
                userCoords,
                userDestCoords,
                rideData.startCoords,
                rideData.destCoords,
                departureTime,
                rideData.departureTime
            );

            // Only include rides with match score >= minimum threshold
            if (matchScore >= parseInt(process.env.MIN_MATCH_PERCENTAGE)) {
                // Get driver info
                const driverDoc = await db.collection('users').doc(rideData.driverId).get();
                const driverData = driverDoc.data();

                rides.push({
                    ...rideData,
                    matchScore,
                    driver: {
                        userId: driverData.userId,
                        name: driverData.name,
                        department: driverData.department,
                        year: driverData.year,
                        trustScore: driverData.trustScore,
                        isVerified: driverData.isVerified
                    }
                });
            }
        }

        // Sort by match score (highest first)
        rides.sort((a, b) => b.matchScore - a.matchScore);

        res.status(200).json({
            success: true,
            data: rides
        });
    } catch (error) {
        console.error('Search rides error:', error);
        res.status(500).json({
            success: false,
            message: 'Error searching rides'
        });
    }
};

/**
 * Get ride details by ID
 * GET /api/rides/:id
 */
const getRideById = async (req, res) => {
    try {
        const { id } = req.params;
        const db = getDB();

        const rideDoc = await db.collection('rides').doc(id).get();

        if (!rideDoc.exists) {
            return res.status(404).json({
                success: false,
                message: 'Ride not found'
            });
        }

        const rideData = rideDoc.data();

        // Get driver info
        const driverDoc = await db.collection('users').doc(rideData.driverId).get();
        const driverData = driverDoc.data();

        res.status(200).json({
            success: true,
            data: {
                ...rideData,
                driver: {
                    userId: driverData.userId,
                    name: driverData.name,
                    department: driverData.department,
                    year: driverData.year,
                    trustScore: driverData.trustScore,
                    isVerified: driverData.isVerified
                }
            }
        });
    } catch (error) {
        console.error('Get ride error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching ride'
        });
    }
};

/**
 * Get rides created by driver
 * GET /api/rides/driver/:userId
 */
const getDriverRides = async (req, res) => {
    try {
        const { userId } = req.params;
        const db = getDB();

        const ridesSnapshot = await db.collection('rides')
            .where('driverId', '==', userId)
            .orderBy('createdAt', 'desc')
            .get();

        const rides = ridesSnapshot.docs.map(doc => doc.data());

        res.status(200).json({
            success: true,
            data: rides
        });
    } catch (error) {
        console.error('Get driver rides error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching driver rides'
        });
    }
};

/**
 * Update ride
 * PUT /api/rides/:id
 */
const updateRide = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.userId;
        const db = getDB();

        const rideDoc = await db.collection('rides').doc(id).get();

        if (!rideDoc.exists) {
            return res.status(404).json({
                success: false,
                message: 'Ride not found'
            });
        }

        const rideData = rideDoc.data();

        // Check if user is the driver
        if (rideData.driverId !== userId) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to update this ride'
            });
        }

        const updates = {
            ...req.body,
            updatedAt: new Date().toISOString()
        };

        await db.collection('rides').doc(id).update(updates);

        res.status(200).json({
            success: true,
            message: 'Ride updated successfully'
        });
    } catch (error) {
        console.error('Update ride error:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating ride'
        });
    }
};

/**
 * Cancel ride
 * DELETE /api/rides/:id
 */
const cancelRide = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.userId;
        const db = getDB();

        const rideDoc = await db.collection('rides').doc(id).get();

        if (!rideDoc.exists) {
            return res.status(404).json({
                success: false,
                message: 'Ride not found'
            });
        }

        const rideData = rideDoc.data();

        // Check if user is the driver
        if (rideData.driverId !== userId) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to cancel this ride'
            });
        }

        await db.collection('rides').doc(id).update({
            status: 'cancelled',
            updatedAt: new Date().toISOString()
        });

        res.status(200).json({
            success: true,
            message: 'Ride cancelled successfully'
        });
    } catch (error) {
        console.error('Cancel ride error:', error);
        res.status(500).json({
            success: false,
            message: 'Error cancelling ride'
        });
    }
};

/**
 * Calculate distance between two coordinates using Haversine formula
 */
const calculateDistance = (coords1, coords2) => {
    const R = 6371; // Earth's radius in km
    const dLat = toRad(coords2.latitude - coords1.latitude);
    const dLon = toRad(coords2.longitude - coords1.longitude);

    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(coords1.latitude)) * Math.cos(toRad(coords2.latitude)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
};

const toRad = (degrees) => degrees * (Math.PI / 180);

module.exports = {
    createRide,
    searchRides,
    getRideById,
    getDriverRides,
    updateRide,
    cancelRide
};
