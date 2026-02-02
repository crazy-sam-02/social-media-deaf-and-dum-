const mongoose = require('mongoose');

const User = require('../models/User'); // Import User model

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');

        // Force index creation
        await User.init();
        console.log('Indexes ensured');

    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;
