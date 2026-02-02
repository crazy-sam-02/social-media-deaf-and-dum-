const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema({
    sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    receiver: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    text: {
        type: String,
    },
    translatedText: {
        type: String,
    },
    type: {
        type: String,
        enum: ['text', 'image', 'video', 'location', 'location_once', 'location_live', 'document'],
        default: 'text'
    },
    location: {
        latitude: Number,
        longitude: Number
    },
    isRead: {
        type: Boolean,
        default: false
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Message', MessageSchema);
