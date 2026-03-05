import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import driverRoutes from "./src/routes/driver.routes.js";

dotenv.config();

// ✅ Connect to MongoDB

const app = express();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Home Route
app.get("/", (req, res) => {
  res.send("Server is running successfully 🚀");
});

// Test Route
app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "Test route working fine ✅"
  });
});

// Driver Application Routes
app.use("/api", driverRoutes);

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server started on port ${PORT}`);
});
