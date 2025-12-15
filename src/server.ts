import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.ts";
import authRoutes from "./routes/authRoutes.ts"
import productRoutes from "./routes/productRoutes.ts"
import adminRoutes from "./routes/adminRoutes.ts"
import { adminMiddleware } from "./middleware/admin.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/product",adminMiddleware, productRoutes);
app.use("/api/admin", adminRoutes)

connectDB();

app.listen(5000, () => console.log("Server running on port 5000"));