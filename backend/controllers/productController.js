
const Product = require("../models/Product");

// Get all products
const getProducts = async (req, res) => {
    try {
        const products = await Product.find();

        res.status(200).json({
            count: products.length,
            products
        });

    } catch (error) {
        console.error("Get Products Error:", error.message);

        res.status(500).json({
            message: "Failed to retrieve products."
        });
    }
};

// Get a single product by ID
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found."
            });
        }

        res.status(200).json(product);

    } catch (error) {
        res.status(400).json({
            message: "Invalid product ID."
        });
    }
};

// Add a new product
const addProduct = async (req, res) => {
    try {
        const {
            name,
            description,
            price,
            image,
            category,
            stock
        } = req.body;

        if (
            !name ||
            !description ||
            price === undefined ||
            !image ||
            !category
        ) {
            return res.status(400).json({
                message: "Please provide all required product details."
            });
        }

        const product = await Product.create({
            name,
            description,
            price,
            image,
            category,
            stock
        });

        res.status(201).json({
            message: "Product added successfully!",
            product
        });

    } catch (error) {
        console.error("Add Product Error:", error.message);

        res.status(400).json({
            message: "Failed to add product.",
            error: error.message
        });
    }
};


// Delete a product
const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        // Check whether product exists
        if (!product) {
            return res.status(404).json({
                message: "Product not found."
            });
        }

        // Delete product from MongoDB
        await Product.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Product deleted successfully!"
        });

    } catch (error) {
        console.error("Delete Product Error:", error.message);

        res.status(400).json({
            message: "Invalid product ID or failed to delete product."
        });
    }
};



module.exports = {
    getProducts,
    getProductById,
    addProduct,
    deleteProduct
};
