
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Frontend connection
app.use(express.static(path.join(__dirname, "../frontend")));

// Import models
const Product = require("./models/Product");
const Order = require("./models/Order");

// Test API
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "Local Store API is running"
    });
});

// Get all products
app.get("/api/products", async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        res.status(500).json({
            message: "Unable to load products"
        });
    }
});

// Place customer order
app.post("/api/orders", async (req, res) => {
    try {
        const { customerName, phone, address, items, total } = req.body;

        if (!customerName || !phone || !address ||
            !Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                message: "Please provide all order details"
            });
        }

        const order = await Order.create({
            customerName,
            phone,
            address,
            items,
            total
        });

        res.status(201).json({
            success: true,
            message: "Order placed successfully!",
            orderId: order._id
        });

    } catch (error) {
        res.status(500).json({
            message: "Could not place order"
        });
    }
});

// Open frontend
app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

// Connect MongoDB and start server
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error.message);
    });
