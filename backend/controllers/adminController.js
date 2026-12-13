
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

// Get all orders with customer and product details
const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("userId", "name email")
            .populate("products.productId", "name image")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: orders.length,
            orders
        });

    } catch (error) {
        console.error("Get All Orders Error:", error.message);

        res.status(500).json({
            message: "Failed to retrieve orders."
        });
    }
};

module.exports = {
    getDashboardStats,
    getAllOrders
};
