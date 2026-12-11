
const Product = require("../models/Product");
const Order = require("../models/Order");
const User = require("../models/User");

// Get Admin Dashboard Statistics
const getDashboardStats = async (req, res) => {
    try {
        // Count total products
        const totalProducts = await Product.countDocuments();

        // Count total orders
        const totalOrders = await Order.countDocuments();

        // Count total users (excluding admin accounts)
        const totalUsers = await User.countDocuments({
            role: "customer"
        });

        // Send dashboard statistics
        res.status(200).json({
            totalProducts,
            totalOrders,
            totalUsers
        });

    } catch (error) {
        console.error("Dashboard Stats Error:", error.message);

        res.status(500).json({
            message: "Failed to retrieve dashboard statistics."
        });
    }
};

module.exports = {
    getDashboardStats
};
