const mongoose = require("mongoose");
const dotenv = require('dotenv');
dotenv.config({ path: "./config.env" });

process.on("uncaughtException", (err) => {
    console.error("Uncaught Exception ", err.name, err.message);
    process.exit(1);
});

const app = require("./index");

const connectToDb = async () => {
    try {
        // Remove deprecated options
        const conn = await mongoose.connect(process.env.DB_URL, {
            serverSelectionTimeoutMS: 10000, // 10 seconds timeout
            socketTimeoutMS: 45000, // 45 seconds socket timeout
        });
        console.log(`✅ Connected to MongoDB: ${conn.connection.name}`);
    } catch (err) {
        console.error("❌ MongoDB connection error:", err.message);
        console.log("🔄 Retrying connection in 5 seconds...");
        setTimeout(connectToDb, 5000); // Retry after 5 seconds
    }
};

connectToDb();

const server = app.listen(process.env.PORT, () => {
    console.log(` Server running on port ${process.env.PORT}`);
});

process.on("unhandledRejection", (err) => {
    console.error("Unhandled Rejection ", err.name, err.message);
    server.close(() => process.exit(1));
});

process.on("SIGTERM", () => {
    console.log("SIGTERM received. Shutting down gracefully");
    server.close(() => {
        mongoose.connection.close(false, () => {
            console.log("MongoDB connection closed");
            process.exit(0);
        });
    });
});
