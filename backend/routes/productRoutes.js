const express = require('express');
const router = express.Router();
const Product = require('../models/productModel');

// --- Placeholder Middleware ---
// In a real app, you would have middleware to authenticate the user
// and check if their role is 'seller' for the create product route.
const isAuthenticatedUser = (req, res, next) => {
    // req.user = { _id: "some_seller_id_from_token" }; // Example user
    console.log("User authentication placeholder...");
    next();
};
const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        // const userRole = 'seller'; // Example role
        // if (!roles.includes(userRole)) {
        //   return res.status(403).json({ message: `Role: ${userRole} is not allowed to access this resource` });
        // }
        console.log("Role authorization placeholder...");
        next();
    };
};
// -----------------------------

/**
 * @route   POST /api/products/new
 * @desc    Create a new product
 * @access  Private (Sellers only)
 */
router.post('/new', isAuthenticatedUser, authorizeRoles('seller'), async (req, res) => {
    // req.body.seller = req.user._id; // Assign seller from authenticated user
    try {
        const product = await Product.create(req.body);
        res.status(201).json({ success: true, product });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

/**
 * @route   GET /api/products
 * @desc    Get all products
 * @access  Public
 */
router.get('/', async (req, res) => {
    const products = await Product.find();
    res.status(200).json({ success: true, products });
});

module.exports = router;