
const express = require("express");
const router = express.Router();

const {
    protect,
    admin
} = require("../middleware/authMiddleware");

const {
    getDashboardStats
} = require("../controllers/adminController");

// Admin dashboard statistics
router.get("/stats", protect, admin, getDashboardStats);

module.exports = router;
