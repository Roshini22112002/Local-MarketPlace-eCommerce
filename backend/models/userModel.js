const mongoose = require('mongoose');

// A single, unified user schema
const userSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        match: [/\S+@\S+\.\S+/, 'is invalid']
    },
    password: {
        type: String,
        required: true,
        select: false // Do not return password on queries by default
    },
    role: {
        type: String,
        enum: ['buyer', 'seller'],
        required: true,
    },
    groupName: { type: String, default: '' },
    image: { type: String, default: '' },
    bio: { type: String, default: '' },

    // Seller-specific fields
    businessCategory: {
        type: [String],
        default: undefined, // Use undefined to prevent empty arrays for buyers
    },
    social: {
        github: { type: String, default: undefined },
        linkedin: { type: String, default: undefined }
    },
    rating: {
        value: { type: Number, default: undefined },
        reviews: { type: Number, default: undefined },
    },
    pastProjects: {
        type: [{
            title: { type: String },
            role: { type: String },
            link: { type: String }
        }],
        default: undefined
    },

    // New seller-specific store details
    store: {
        name: { type: String, default: undefined },
        location: { type: String, default: undefined },
        contact: {
            email: { type: String, default: undefined },
            phone: { type: String, default: undefined },
        },
        preferredProducts: { type: [String], default: undefined },
    },
    products: {
        type: [{ type: mongoose.Schema.ObjectId, ref: 'Product' }],
        default: undefined
    },

    // Buyer-specific fields
    shippingAddresses: {
        type: [{
            address: { type: String },
            city: { type: String },
            state: { type: String },
            country: { type: String },
            pinCode: { type: String },
        }],
        default: undefined
    },
    wishlist: {
        type: [{ type: mongoose.Schema.ObjectId, ref: 'Product' }],
        default: undefined
    },
    orders: {
        type: [{ type: mongoose.Schema.ObjectId, ref: 'Order' }], // Assumes an 'Order' model will be created
        default: undefined
    }
}, {
    // Mongoose options
    timestamps: true, // Automatically add createdAt and updatedAt fields
    collection: 'users',
});

// --- METHODS ---
// userSchema.methods.comparePassword = async function (candidatePassword) {
//     return await bcrypt.compare(candidatePassword, this.password);
// };

module.exports = mongoose.model('User', userSchema);
