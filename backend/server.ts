import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import connectDB from "./config/db";
import authRoutes from "./routes/auth";
import todoRoutes from "./routes/todos";
import adminRoutes from "./routes/admin";

dotenv.config();

const app = express();

// ✅ Allow credentials for cookies
app.use(
  cors({
    origin: "http://localhost:5173", // your frontend origin
    credentials: true,              // ✅ allow sending cookies
  })
);

app.use(bodyParser.json());
app.use(cookieParser()); // ✅ for parsing refresh token cookies

// Routes
app.use("/auth", authRoutes);
app.use("/todos", todoRoutes);
app.use("/admin", adminRoutes);
app.use("/uploads", express.static("uploads"));

connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
