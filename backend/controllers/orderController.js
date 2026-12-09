
const Order = require("../models/Order");
const Product = require("../models/Product");
const mongoose = require("mongoose");

// Create a new order
const createOrder = async (req, res) => {
    const session = await mongoose.startSession();

    try {
        const { products, address } = req.body;

        // Validate request
        if (!Array.isArray(products) || products.length === 0 || !address?.trim()) {
            return res.status(400).json({
                message: "Please provide products and delivery address."
            });
        }

        // Validate product IDs and quantities
        for (const item of products) {
            if (
                !mongoose.Types.ObjectId.isValid(item.productId) ||
                !Number.isInteger(item.quantity) ||
                item.quantity < 1
            ) {
                return res.status(400).json({
                    message: "Invalid product ID or quantity."
                });
            }
        }

        // Combine duplicate product IDs
        const quantityMap = new Map();

        for (const item of products) {
            const id = item.productId.toString();
            quantityMap.set(
                id,
                (quantityMap.get(id) || 0) + item.quantity
            );
        }

        const orderProducts = [];
        let totalAmount = 0;

        // Use a transaction so stock and order save together
        await session.withTransaction(async () => {
            for (const [productId, quantity] of quantityMap) {
                const product = await Product.findById(productId)
                    .session(session);

                if (!product) {
                    throw new Error("PRODUCT_NOT_FOUND");
                }

                if (product.stock < quantity) {
                    throw new Error("INSUFFICIENT_STOCK");
                }

                // Reduce stock
                const updatedProduct = await Product.findOneAndUpdate(
                    {
                        _id: productId,
                        stock: { $gte: quantity }
                    },
                    {
                        $inc: { stock: -quantity }
                    },
                    {
                        new: true,
                        session
                    }
                );

                if (!updatedProduct) {
                    throw new Error("INSUFFICIENT_STOCK");
                }

                // Calculate price using database value
                orderProducts.push({
                    productId: product._id,
                    quantity,
                    price: product.price
                });

                totalAmount += product.price * quantity;
            }

            // Save order
            await Order.create([{
                userId: req.user.id,
                products: orderProducts,
                totalAmount,
                address: address.trim()
            }], { session });
        });

        res.status(201).json({
            message: "Order placed successfully!",
            totalAmount
        });

    } catch (error) {
        console.error("Create Order Error:", error.message);

        if (error.message === "PRODUCT_NOT_FOUND") {
            return res.status(404).json({
                message: "One or more products were not found."
            });
        }

        if (error.message === "INSUFFICIENT_STOCK") {
            return res.status(400).json({
                message: "Insufficient product stock."
            });
        }

        res.status(500).json({
            message: "Failed to place order."
        });

    } finally {
        await session.endSession();
    }
};

// Get orders for logged-in user
const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({
            userId: req.user.id
        })
        .populate("products.productId", "name image")
        .sort({ createdAt: -1 });

        res.status(200).json({
            count: orders.length,
            orders
        });

    } catch (error) {
        console.error("Get Orders Error:", error.message);

        res.status(500).json({
            message: "Failed to retrieve orders."
        });
    }
};

module.exports = {
    createOrder,
    getMyOrders
};
