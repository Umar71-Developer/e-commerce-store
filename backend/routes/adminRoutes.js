
const express = require("express");
const router = express.Router();

const {
    protect,
    admin
} = require("../middleware/authMiddleware");

const {
    getDashboardStats,
    getAllOrders
} = require("../controllers/adminController");

// Admin dashboard statistics
router.get("/stats", protect, admin, getDashboardStats);

// All orders (admin only)
router.get("/orders", protect, admin, getAllOrders);

module.exports = router;
