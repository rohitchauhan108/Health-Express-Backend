import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import driverRoutes from "./src/routes/driver.routes.js";

dotenv.config();

// ✅ Connect to MongoDB

const app = express();

// Middleware
const corsOptions = {
  origin: ["https://healthexpressambulette.com", "http://localhost:3000"],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));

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

// ✅ Global Error Handler for Multer and other errors
app.use((err, req, res, next) => {
  console.error("❌ Global Error Handler:", err);

  // Handle Multer errors
  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(413).json({
      success: false,
      message: "File size exceeds 5MB limit",
    });
  }

  if (err instanceof Error && err.message.includes("Only PDF")) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  if (err.code === "LIMIT_PART_COUNT") {
    return res.status(400).json({
      success: false,
      message: "Too many file parts",
    });
  }

  // Generic error response
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "An error occurred while processing your request",
  });
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server started on port ${PORT}`);
});
