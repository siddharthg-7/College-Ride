/**
 * Chat Service using WebSocket (Socket.IO)
 * Provides real-time messaging for rides
 */

const setupChatSocket = (io) => {
    // Chat namespace
    const chatNamespace = io.of('/chat');

    chatNamespace.on('connection', (socket) => {
        console.log(`User connected to chat: ${socket.id}`);

        // Join ride chat room
        socket.on('join_ride_chat', ({ rideId, userId }) => {
            socket.join(`ride_${rideId}`);
            console.log(`User ${userId} joined ride ${rideId} chat`);

            // Notify others in the room
            socket.to(`ride_${rideId}`).emit('user_joined', {
                userId,
                timestamp: new Date().toISOString()
            });
        });

        // Send message
        socket.on('send_message', ({ rideId, userId, userName, message }) => {
            const messageData = {
                messageId: generateMessageId(),
                rideId,
                userId,
                userName,
                message,
                timestamp: new Date().toISOString()
            };

            // Broadcast to all users in the ride chat
            chatNamespace.to(`ride_${rideId}`).emit('receive_message', messageData);

            console.log(`Message sent in ride ${rideId} by ${userName}`);
        });

        // Leave ride chat
        socket.on('leave_ride_chat', ({ rideId, userId }) => {
            socket.leave(`ride_${rideId}`);
            console.log(`User ${userId} left ride ${rideId} chat`);

            // Notify others
            socket.to(`ride_${rideId}`).emit('user_left', {
                userId,
                timestamp: new Date().toISOString()
            });
        });

        // Typing indicator
        socket.on('typing', ({ rideId, userId, userName }) => {
            socket.to(`ride_${rideId}`).emit('user_typing', {
                userId,
                userName
            });
        });

        // Disconnect
        socket.on('disconnect', () => {
            console.log(`User disconnected from chat: ${socket.id}`);
        });
    });
};

/**
 * Generate unique message ID
 */
const generateMessageId = () => {
    return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

module.exports = {
    setupChatSocket
};
