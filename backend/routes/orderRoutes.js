
const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
    createOrder,
    getMyOrders
} = require("../controllers/orderController");

// Place a new order (login required)
router.post("/", protect, createOrder);

// Get orders of the logged-in user
router.get("/my-orders", protect, getMyOrders);

module.exports = router;
