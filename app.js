const express = require("express");
const cors = require("cors");
const mongoSanitize = require("express-mongo-sanitize");
const rateLimit = require("express-rate-limit");

const authRoutes = require("./routes/authRoutes");
const noteRoutes = require("./routes/noteRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();

// Proxy setting
app.set("trust proxy", 1);

// Body parser
app.use(express.json());

// CORS
app.use(cors());

// Mongo sanitizer
app.use(mongoSanitize());

// Global rate limiter
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: {
    message: "Too many requests from this IP. Please try again later."
  }
});

app.use(globalLimiter);

// Test route
app.get("/", (req, res) => {
  res.json({
    message: "Secure Notes API is running"
  });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);

// Error middleware
app.use(errorMiddleware);

module.exports = app;