// ============================================
// SERVER.JS — Main Entry Point
// ============================================
// This is the FIRST file that runs when you start the server.
// It's like the "main gate" of your application.
//
// What this file does:
//   1. Loads environment variables (.env file)
//   2. Imports required packages
//   3. Creates the Express app
//   4. Sets up middleware (JSON parser, CORS)
//   5. Connects to MongoDB
//   6. Defines routes (API endpoints)
//   7. Starts listening for requests
//
// To run: npm run dev (with nodemon) or npm start (without)
// ============================================

// ============================================
// STEP 1: Load Environment Variables
// ============================================
// dotenv reads the .env file and puts all variables into process.env
// MUST be at the very top, before anything else uses process.env
const dotenv = require("dotenv");
dotenv.config();

// ============================================
// STEP 2: Import Required Packages
// ============================================
const express = require("express"); // Web framework
const cors = require("cors"); // Cross-Origin Resource Sharing
const connectDB = require("./config/db"); // Our database connection function

// ============================================
// STEP 3: Create Express Application
// ============================================
// express() creates a new Express application
// This 'app' object has methods for:
//   - Routing (app.get, app.post, app.put, app.delete)
//   - Middleware (app.use)
//   - Starting server (app.listen)
const app = express();

// ============================================
// STEP 4: Set Up Middleware
// ============================================
// Middleware runs on EVERY request before reaching your routes

// 4a. JSON Parser
// Allows the server to understand JSON data sent in request body
// Without this, req.body would be undefined
// Example: When frontend sends { "name": "Kinza", "email": "..." }
//          This middleware parses it so you can access req.body.name
app.use(express.json());

// 4b. URL Encoded Parser
// Allows the server to understand form data (like HTML form submissions)
// extended: true allows nested objects in form data
app.use(express.urlencoded({ extended: true }));

// 4c. CORS (Cross-Origin Resource Sharing)
// Allows our React frontend (port 5173) to make requests to this backend (port 5000)
// Without CORS, the browser would block all requests from React to Express
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173", // Allowed origin
    credentials: true, // Allow cookies to be sent
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"], // Allowed HTTP methods
    allowedHeaders: ["Content-Type", "Authorization"], // Allowed headers
  })
);

// ============================================
// STEP 5: Connect to MongoDB
// ============================================
// Call our connectDB function (from config/db.js)
// This establishes the connection to MongoDB Atlas or local MongoDB
connectDB();

// ============================================
// STEP 6: Define Routes
// ============================================
// For now, we have a simple test route
// In Phase 2, we'll add auth, product, order routes here

// Test Route — Check if server is running
// When you visit http://localhost:5000/ in browser, you'll see this response
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🛍️ FashionStore By Kinza API is running!",
    version: "1.0.0",
    endpoints: {
      auth: "/api/auth (coming in Phase 2)",
      products: "/api/products (coming in Phase 3)",
      cart: "/api/cart (coming in Phase 4)",
      orders: "/api/orders (coming in Phase 4)",
    },
  });
});

// Health Check Route — Useful for monitoring
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Server is healthy",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
  });
});

// ============================================
// PHASE 2 ROUTES WILL GO HERE:
// ============================================
// app.use("/api/auth", require("./routes/authRoutes"));
// app.use("/api/products", require("./routes/productRoutes"));
// app.use("/api/categories", require("./routes/categoryRoutes"));
// app.use("/api/cart", require("./routes/cartRoutes"));
// app.use("/api/orders", require("./routes/orderRoutes"));
// app.use("/api/reviews", require("./routes/reviewRoutes"));
// app.use("/api/users", require("./routes/userRoutes"));

// ============================================
// 404 Handler — Route Not Found
// ============================================
// If someone visits a URL that doesn't exist, send a 404 error
// This MUST be after all other routes
app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.originalUrl}`,
  });
});

// ============================================
// Global Error Handler
// ============================================
// Catches any errors thrown in routes/middleware
// Must have 4 parameters (err, req, res, next) for Express to recognize it as error handler
app.use((err, req, res, next) => {
  console.error("❌ Error:", err.message);

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
    // Only show error stack in development (not in production)
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
});

// ============================================
// STEP 7: Start the Server
// ============================================
// app.listen() starts the server and makes it listen for incoming requests
// PORT comes from .env file (default 5000 if not set)
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`\n🚀 Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
  console.log(`📍 Local: http://localhost:${PORT}`);
  console.log(`🛍️  FashionStore By Kinza — Backend Ready!\n`);
});
