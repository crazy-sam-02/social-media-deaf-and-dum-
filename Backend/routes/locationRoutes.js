const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

// Update Location Coordinates
router.put('/update', auth, async (req, res) => {
    try {
        const { latitude, longitude } = req.body;

        // Validate coordinates
        if (!latitude || !longitude || isNaN(latitude) || isNaN(longitude)) {
            return res.status(400).json({ msg: 'Invalid coordinates' });
        }

        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ msg: 'User not found' });

        user.location = {
            type: 'Point',
            coordinates: [longitude, latitude] // Mongo expects [lng, lat]
        };

        // If live sharing is active but expired, stop it
        if (user.locationSharing.isLive && user.locationSharing.expiresAt && new Date() > user.locationSharing.expiresAt) {
            user.locationSharing.isLive = false;
            user.locationSharing.expiresAt = null;
        }

        // Only save lastSeen/online status if needed, but updating location implies activity
        user.isOnline = true;
        user.lastSeen = Date.now();

        await user.save();
        res.json({ msg: 'Location updated', sharing: user.locationSharing });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Start Live Sharing
router.post('/start', auth, async (req, res) => {
    try {
        const { durationMinutes } = req.body;
        const duration = durationMinutes ? parseInt(durationMinutes) : 60; // Default 1 hour

        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ msg: 'User not found' });

        user.locationSharing.isLive = true;
        user.locationSharing.expiresAt = new Date(Date.now() + duration * 60000);

        await user.save();
        res.json({ msg: 'Live sharing started', expiresAt: user.locationSharing.expiresAt });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Stop Live Sharing
router.post('/stop', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ msg: 'User not found' });

        user.locationSharing.isLive = false;
        user.locationSharing.expiresAt = null;

        await user.save();
        res.json({ msg: 'Live sharing stopped' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Get Active Sharers in a specific chat context (Assuming one-on-one for now via friendId)
// Or get status of a specific user
router.get('/status/:userId', auth, async (req, res) => {
    try {
        const user = await User.findById(req.params.userId).select('locationSharing location name avatar');
        if (!user) return res.status(404).json({ msg: 'User not found' });

        // Check if expired
        if (user.locationSharing.isLive && user.locationSharing.expiresAt && new Date() > user.locationSharing.expiresAt) {
            user.locationSharing.isLive = false;
            user.locationSharing.expiresAt = null;
            await user.save();
        }

        res.json({
            isLive: user.locationSharing.isLive,
            expiresAt: user.locationSharing.expiresAt,
            location: user.locationSharing.isLive ? {
                latitude: user.location.coordinates[1],
                longitude: user.location.coordinates[0]
            } : null
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
