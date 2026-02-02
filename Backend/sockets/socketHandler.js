const { translateText } = require('../services/translator');
const User = require('../models/User');

const Message = require('../models/Message');

const userSocketMap = new Map(); // socketId -> userId

const socketHandler = (io) => {
    io.on('connection', (socket) => {
        console.log('User connected:', socket.id);

        socket.on('join_user', async (userId) => {
            socket.join(userId);
            userSocketMap.set(socket.id, userId);

            console.log(`User ${userId} joined their room`);

            // Update online status in DB
            await User.findByIdAndUpdate(userId, { isOnline: true });

            // Broadcast to everyone that this user is online
            socket.broadcast.emit('user_status_change', { userId, isOnline: true });
        });

        socket.on('send_message', async ({ senderId, receiverId, text, targetLanguage }) => {
            try {
                // Translate Message
                const translatedText = await translateText(text, targetLanguage);

                const newMessage = new Message({
                    sender: senderId,
                    receiver: receiverId,
                    text: text,
                    translatedText: translatedText,
                    type: 'text',
                    timestamp: new Date()
                });

                await newMessage.save();

                const messageData = {
                    id: newMessage._id,
                    sender: senderId,
                    receiver: receiverId,
                    text,
                    translatedText,
                    timestamp: newMessage.timestamp,
                    type: 'text'
                };

                // Emit to receiver
                io.to(receiverId).emit('receive_message', messageData);
                // Emit back to sender (to confirm sent and provide ID)
                io.to(senderId).emit('message_sent', messageData);
            } catch (err) {
                console.error("Message error", err);
            }
        });

        // One-time Location Sharing ("share_location" used for static/one-time)
        // Renaming/Aliasing for clarity in code, keeping event name same for frontend compat
        socket.on('share_location', async ({ senderId, receiverId, location, isLive }) => {
            try {
                // Determine type based on isLive flag
                const type = isLive ? 'location_live' : 'location_once';

                const newMessage = new Message({
                    sender: senderId,
                    receiver: receiverId,
                    location: location,
                    type: type,
                    timestamp: new Date()
                });

                await newMessage.save();

                const locationData = {
                    id: newMessage._id,
                    sender: senderId,
                    receiver: receiverId,
                    location, // { latitude, longitude }
                    timestamp: newMessage.timestamp,
                    type: type
                };

                io.to(receiverId).emit('receive_message', locationData);
                io.to(senderId).emit('message_sent', locationData);
            } catch (err) {
                console.error("Location share error", err);
            }
        });

        // Live Location Stream Update (Frequent updates, don't save every point to Message DB to save space, relies on User DB)
        // Client sends this periodically
        socket.on('location_update', async ({ userId, receiverId, location }) => {
            // 1. Update User DB (optional here if API /update is used, but socket is faster)
            // For high frequency, maybe debounce DB writes or just emit to room.
            // We will emit to the receiver so their map updates in real-time.

            io.to(receiverId).emit('live_location_update', {
                userId,
                location
            });
        });

        // Typing Indicators
        socket.on('typing_start', ({ senderId, receiverId }) => {
            io.to(receiverId).emit('user_typing', { senderId, isTyping: true });
        });

        socket.on('typing_stop', ({ senderId, receiverId }) => {
            io.to(receiverId).emit('user_typing', { senderId, isTyping: false });
        });

        // Read Receipts
        socket.on('message_read', ({ messageId, senderId, readerId }) => {
            io.to(senderId).emit('message_read_status', { messageId, readerId });
        });

        // WebRTC Signaling
        socket.on("call_user", (data) => {
            io.to(data.userToCall).emit("call_user", { signal: data.signalData, from: data.from, name: data.name });
        });

        socket.on("answer_call", (data) => {
            io.to(data.to).emit("call_accepted", data.signal);
        });

        // Live Speech Translation during Call
        socket.on("speech_data", async ({ text, targetLanguage, roomId }) => {
            // Translate the spoken text
            const translated = await translateText(text, targetLanguage);
            socket.to(roomId).emit("live_caption", { original: text, translated });
        });

        socket.on('disconnect', async () => {
            console.log('User disconnected:', socket.id);
            const userId = userSocketMap.get(socket.id);

            if (userId) {
                // Set user offline
                await User.findByIdAndUpdate(userId, { isOnline: false, lastSeen: Date.now() });

                // Broadcast offline status
                socket.broadcast.emit('user_status_change', { userId, isOnline: false });

                userSocketMap.delete(socket.id);
            }
        });
    });
};

module.exports = socketHandler;
