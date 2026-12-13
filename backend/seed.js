
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");

dotenv.config();

const products = [
    { name: "Fresh Apples", description: "Fresh and naturally sweet apples.", price: 120, category: "Fruits", image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=700", stock: 30 },
    { name: "Farm Fresh Bananas", description: "Naturally ripened fresh bananas.", price: 60, category: "Fruits", image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=700", stock: 40 },
    { name: "Fresh Tomatoes", description: "Fresh red tomatoes for daily cooking.", price: 35, category: "Vegetables", image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=700", stock: 35 },
    { name: "Green Broccoli", description: "Fresh green broccoli for healthy meals.", price: 80, category: "Vegetables", image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=700", stock: 20 },
    { name: "Whole Milk", description: "Fresh and creamy everyday milk.", price: 32, category: "Dairy", image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=700", stock: 25 },
    { name: "Fresh Bread", description: "Soft bakery bread for breakfast.", price: 45, category: "Bakery", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=700", stock: 18 },
    { name: "Orange Juice", description: "Refreshing orange juice.", price: 90, category: "Beverages", image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=700", stock: 15 },
    { name: "Fresh Potato", description: "Fresh potatoes for everyday cooking.", price: 40, category: "Vegetables", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=700", stock: 50 }
];

async function seedDatabase() {
    try {
        console.log("Starting database connection...");

        if (!process.env.MONGODB_URI) {
            throw new Error("MONGODB_URI is missing from .env");
        }

        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB Connected Successfully!");

        await Product.deleteMany({});
        await Product.insertMany(products);

        console.log("Sample products added successfully!");

        await mongoose.disconnect();
        process.exit(0);

    } catch (error) {
        console.error("Seeding Error:", error.message);
        await mongoose.disconnect();
        process.exit(1);
    }
}

seedDatabase();
