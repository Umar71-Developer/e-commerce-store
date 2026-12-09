
const express = require("express");
const router = express.Router();

const {
    getProducts,
    getProductById,
    addProduct
} = require("../controllers/productController");

// Get all products
router.get("/", getProducts);

// Get one product by ID
router.get("/:id", getProductById);

// Add a new product
router.post("/", addProduct);

module.exports = router;
