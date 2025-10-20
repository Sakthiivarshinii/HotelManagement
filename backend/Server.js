const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const stockRoutes = require("./Routes/StockRoutes");
require("dotenv").config(); // load .env

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Atlas connection
const uri = process.env.MONGO_URI;

mongoose
  .connect(uri)
  .then(() => console.log("✅ MongoDB Atlas Connected"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// Routes
app.use("/api/stock", stockRoutes);

//
// ✅ --- Login & Signup Routes ---
//
const users = []; // temporary in-memory user storage

// Signup
app.post("/signup", (req, res) => {
  const { user, password } = req.body;
  if (!user || !password) {
    return res.status(400).json({ message: "Please fill all fields" });
  }

  const existing = users.find((u) => u.user === user);
  if (existing) {
    return res.status(400).json({ message: "User already exists" });
  }

  const newUser = { user, password };
  users.push(newUser);

  res.status(201).json({ message: "✅ Signup successful", user: newUser });
});

// Login
app.post("/login", (req, res) => {
  const { user, password } = req.body;
  const existing = users.find(
    (u) => u.user === user && u.password === password
  );

  if (!existing) {
    return res.status(401).json({ message: "❌ Invalid username or password" });
  }

  // Dummy token generation
  const token = Math.random().toString(36).substr(2);
  res.json({
    message: "✅ Login successful",
    token,
    user: { user },
  });
});

//
// ✅ Default Route
//
app.get("/", (req, res) => {
  res.send("Server is running successfully 🚀");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
