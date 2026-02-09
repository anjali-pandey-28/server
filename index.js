const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const emergencyRoutes = require("./routes/emergencyRoutes");

require("dotenv").config();

const app = express();
const rateLimit = require("express-rate-limit");

const limiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 60,
});

app.use(limiter);




// Middlewares
app.use(
  cors({
    origin: process.env.CLIENT_URL,
  })
);

app.use(express.json());

app.use("/api/emergency", emergencyRoutes);


// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

// Test route
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "LifeSaver backend running",
  });
});

// Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
