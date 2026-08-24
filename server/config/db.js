const mongoose = require("mongoose");

const connectDB = async () => {
    if (!process.env.MONGO_URI) {
        console.log("MongoDB URI is not configured. Continuing without a database connection.");
        return;
    }

    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected");
    } catch (err) {
        console.log("MongoDB connection failed:", err.message);
    }
};

module.exports = connectDB;