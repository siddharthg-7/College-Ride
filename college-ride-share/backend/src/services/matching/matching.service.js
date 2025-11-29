/**
 * Matching Engine Service
 * Calculates match scores between riders and rides based on multiple factors
 */

/**
 * Calculate match score between user and ride
 * @param {Object} userStart - User's start coordinates
 * @param {Object} userDest - User's destination coordinates
 * @param {Object} rideStart - Ride's start coordinates
 * @param {Object} rideDest - Ride's destination coordinates
 * @param {String} userTime - User's preferred departure time
 * @param {String} rideTime - Ride's departure time
 * @returns {Number} Match score (0-100)
 */
const calculateMatchScore = async (userStart, userDest, rideStart, rideDest, userTime, rideTime) => {
    // Calculate route overlap (50% weight)
    const routeOverlap = calculateRouteOverlap(userStart, userDest, rideStart, rideDest);

    // Calculate time compatibility (30% weight)
    const timeCompatibility = calculateTimeCompatibility(userTime, rideTime);

    // Calculate proximity (20% weight)
    const proximityScore = calculateProximity(userStart, rideStart);

    // Weighted average
    const matchScore = (
        routeOverlap * 0.5 +
        timeCompatibility * 0.3 +
        proximityScore * 0.2
    );

    return Math.round(matchScore);
};

/**
 * Calculate route overlap percentage
 */
const calculateRouteOverlap = (userStart, userDest, rideStart, rideDest) => {
    // Calculate distances
    const userDistance = calculateDistance(userStart, userDest);
    const rideDistance = calculateDistance(rideStart, rideDest);

    // Calculate how much of user's route overlaps with ride's route
    // Using simplified approach: check if destinations are close and routes are similar

    const startProximity = calculateDistance(userStart, rideStart);
    const destProximity = calculateDistance(userDest, rideDest);

    // If start and end points are within 2km, consider it a good overlap
    const maxProximity = 2; // km

    const startScore = Math.max(0, 100 - (startProximity / maxProximity) * 100);
    const destScore = Math.max(0, 100 - (destProximity / maxProximity) * 100);

    // Average of start and destination proximity
    return (startScore + destScore) / 2;
};

/**
 * Calculate time compatibility
 */
const calculateTimeCompatibility = (userTime, rideTime) => {
    const userDate = new Date(userTime);
    const rideDate = new Date(rideTime);

    // Calculate time difference in minutes
    const diffMinutes = Math.abs(userDate - rideDate) / (1000 * 60);

    // Perfect match if within 15 minutes
    if (diffMinutes <= 15) return 100;

    // Decrease score linearly up to 60 minutes
    if (diffMinutes <= 60) {
        return 100 - ((diffMinutes - 15) / 45) * 100;
    }

    // Very low score after 60 minutes
    return Math.max(0, 20 - (diffMinutes - 60) / 10);
};

/**
 * Calculate proximity score
 */
const calculateProximity = (point1, point2) => {
    const distance = calculateDistance(point1, point2);

    // Perfect score if within 500m
    if (distance <= 0.5) return 100;

    // Decrease score up to 5km
    if (distance <= 5) {
        return 100 - ((distance - 0.5) / 4.5) * 80;
    }

    // Low score beyond 5km
    return Math.max(0, 20 - (distance - 5));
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
    calculateMatchScore,
    calculateDistance
};
