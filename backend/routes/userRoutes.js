const express = require('express');
const router = express.Router();
const User = require('../models/userModel');
// const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Middleware to protect routes (example)
const protect = (req, res, next) => {
    // This is a placeholder for your actual auth middleware.
    // You would typically get the token from the Authorization header.
    console.log('Protecting route...');
    next();
};

// Middleware to restrict access to sellers only (example)
const sellerOnly = async (req, res, next) => {
    // You would get userId from the decoded token in a real app
    // const user = await User.findById(req.user.id);
    // if (user && user.role === 'seller') {
    //     next();
    // } else {
    //     res.status(403).json({ message: 'Access denied. Sellers only.' });
    // }
    console.log('Seller only route...');
    next();
};

/**
 * @route   POST /api/user/register
 * @desc    Register a new user (buyer or seller)
 * @access  Public
 */
router.post('/register', async (req, res) => {
    const { name, email, password, role, ...otherFields } = req.body;

    if (!name || !email || !password || !role) {
        return res.status(400).json({ message: 'Please provide name, email, password, and role' });
    }

    if (!['buyer', 'seller'].includes(role)) {
        return res.status(400).json({ message: 'Invalid role specified.' });
    }

    try {
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // const salt = await bcrypt.genSalt(10);
        // const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = {
            name,
            email,
            password, // password,
            role,
        };

        // Add seller-specific fields if the role is 'seller'
        if (role === 'seller') {
            Object.assign(newUser, {
                businessCategory: otherFields.businessCategory || [],
                social: otherFields.social || {},
                rating: { value: 0, reviews: 0 },
                pastProjects: otherFields.pastProjects || [],
                bio: otherFields.bio || ''
            });
        }

        user = new User(newUser);
        await user.save();

        res.status(201).json({ message: 'User registered successfully', userId: user.id });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

/**
 * @route   PUT /api/user/profile
 * @desc    Update seller profile information
 * @access  Private (Sellers Only)
 */
router.put('/profile', protect, sellerOnly, async (req, res) => {
    // In a real application, the user ID would come from the authenticated token
    // const userId = req.user.id;
    // For demonstration, we'll assume a placeholder ID.
    // You would need to replace this with your actual authentication logic.
    const userId = "60d5ec49a4d3f2b8c8a5b8a8"; // Example placeholder user ID

    const {
        name,
        image,
        bio,
        businessCategory,
        social,
        pastProjects,
        store
    } = req.body;

    try {
        let user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Construct the fields to update
        const profileFields = {};
        if (name) profileFields.name = name;
        if (image) profileFields.image = image;
        if (bio) profileFields.bio = bio;
        if (businessCategory) profileFields.businessCategory = businessCategory;
        if (social) profileFields.social = { ...user.social, ...social };
        if (pastProjects) profileFields.pastProjects = pastProjects;
        if (store) profileFields.store = { ...user.store, ...store };

        // Find and update the user's profile
        user = await User.findByIdAndUpdate(userId, { $set: profileFields }, { new: true }).select('-password');

        res.json(user);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;