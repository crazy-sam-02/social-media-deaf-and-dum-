const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth'); // Need to create middleware

// Update Location
router.put('/location', auth, async (req, res) => {
    try {
        const { latitude, longitude } = req.body;
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ msg: 'User not found' });

        user.location = {
            type: 'Point',
            coordinates: [longitude, latitude]
        };
        await user.save();
        res.json(user);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Get Nearby Users
router.get('/nearby', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user || !user.location || !user.location.coordinates) {
            return res.status(400).json({ msg: 'User location not set' });
        }

        const longitude = user.location.coordinates[0];
        const latitude = user.location.coordinates[1];
        const distanceInMeters = 50000; // 50km

        const nearbyUsers = await User.find({
            location: {
                $near: {
                    $geometry: {
                        type: "Point",
                        coordinates: [longitude, latitude]
                    },
                    $maxDistance: distanceInMeters
                }
            },
            _id: { $ne: req.user.id } // Exclude self
        }).select('-password'); // Exclude password

        res.json(nearbyUsers);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});


// Search Users
router.get('/search/:query', auth, async (req, res) => {
    try {
        const query = req.params.query;
        // Search by username or name (case insensitive)
        const users = await User.find({
            $or: [
                { username: { $regex: query, $options: 'i' } },
                { name: { $regex: query, $options: 'i' } }
            ],
            _id: { $ne: req.user.id } // Exclude self
        }).select('name username _id isOnline');

        res.json(users);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Send Friend Request
router.post('/request-friend/:id', auth, async (req, res) => {
    try {
        const userToRequest = await User.findById(req.params.id);
        const me = await User.findById(req.user.id);

        if (!userToRequest) return res.status(404).json({ msg: 'User not found' });

        // Check if already friends or requested
        if (me.friends.includes(req.params.id)) {
            return res.status(400).json({ msg: 'Already friends' });
        }

        const existingRequest = userToRequest.friendRequests.find(
            req => req.from.toString() === me.id
        );

        if (existingRequest) {
            return res.status(400).json({ msg: 'Request already sent' });
        }

        userToRequest.friendRequests.push({ from: me.id });
        await userToRequest.save();

        res.json({ msg: 'Friend request sent' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Accept Friend Request
router.post('/accept-friend/:requestId', auth, async (req, res) => {
    try {
        const me = await User.findById(req.user.id);
        const request = me.friendRequests.find(req => req._id.toString() === req.params.requestId || req.from.toString() === req.params.requestId);

        // Note: requestId in params can be the User ID of the requester if we simplify logic, 
        // but robustly should be the request object ID or searching by 'from' user ID.
        // Let's assume params passed is the UserID of the who sent the request for simplicity

        const requesterId = req.params.requestId;
        const requestIndex = me.friendRequests.findIndex(r => r.from.toString() === requesterId);

        if (requestIndex === -1) return res.status(404).json({ msg: 'Request not found' });

        // Add to friends list for both
        const requester = await User.findById(requesterId);

        me.friends.push(requesterId);
        requester.friends.push(me.id);

        // Remove from requests
        me.friendRequests.splice(requestIndex, 1);

        await me.save();
        await requester.save();

        res.json(me.friends);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Get My Friends
router.get('/friends', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).populate('friends', 'name username isOnline email');
        res.json(user.friends);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Get Pending Requests
router.get('/requests', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).populate('friendRequests.from', 'name username');
        res.json(user.friendRequests);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
