
const express = require("express");
const router = express.Router();

const {
    protect,
    admin
} = require("../middleware/authMiddleware");

const {
    getProducts,
    getProductById,
    addProduct
} = require("../controllers/productController");

// Get all products (Public)
router.get("/", getProducts);

// Get one product by ID (Public)
router.get("/:id", getProductById);

// Add a new product (Admin only)
router.post("/", protect, admin, addProduct);

module.exports = router;
