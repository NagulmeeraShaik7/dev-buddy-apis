import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import authRoutes from "./apps/auth/routes/auth.route.js";
import errorMiddleware from "./middlewares/error.middleware.js";

dotenv.config();

const app = express();
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);

// Error Middleware
app.use(errorMiddleware);

const PORT = process.env.PORT || 3500;

// Connect to MongoDB and start server
(async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MongoDB connection URI is missing in .env");
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected");

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    process.exit(1);
  }
})();
