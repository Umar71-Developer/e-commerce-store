
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

// Load environment variables
dotenv.config({ path: "./backend/.env" });

// Create Express application
const app = express();

// Middleware
app.use(express.json());

// Connect to MongoDB and start server
const startServer = async () => {
    await connectDB();

    app.get("/", (req, res) => {
        res.send("Welcome to CodeAlpha E-Commerce Store API!");
    });

    app.get("/api/test", (req, res) => {
        res.json({
            message: "Backend server is working successfully!"
        });
    });

    app.listen(process.env.PORT || 5000, () => {
        console.log(
            `Server is running on http://localhost:${process.env.PORT || 5000}`
        );
    });
};

startServer();
