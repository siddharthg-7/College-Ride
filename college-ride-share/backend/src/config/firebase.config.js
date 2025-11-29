const admin = require('firebase-admin');

let db = null;

/**
 * Initialize Firebase Admin SDK
 */
const initializeFirebase = () => {
    try {
        // In production, use service account JSON file
        // For development, you can use environment variables
        const serviceAccount = {
            projectId: process.env.FIREBASE_PROJECT_ID,
            privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
            clientEmail: process.env.FIREBASE_CLIENT_EMAIL
        };

        admin.initializeApp({
            credential: admin.credential.cert(serviceAccount),
            databaseURL: `https://${process.env.FIREBASE_PROJECT_ID}.firebaseio.com`
        });

        db = admin.firestore();
        console.log('✅ Firebase initialized successfully');
    } catch (error) {
        console.error('❌ Firebase initialization error:', error.message);
        process.exit(1);
    }
};

/**
 * Get Firestore database instance
 */
const getDB = () => {
    if (!db) {
        throw new Error('Firebase not initialized. Call initializeFirebase() first.');
    }
    return db;
};

/**
 * Get Firebase Admin instance
 */
const getAdmin = () => admin;

module.exports = {
    initializeFirebase,
    getDB,
    getAdmin
};
