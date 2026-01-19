const express = require("express");   // ✅ You forgot this import!
const dotenv = require("dotenv");
const connectDB = require("./src/config/db");
const app = require("./src/app");

dotenv.config(); 
connectDB();

// ⭐ Make uploads folder public (must be BEFORE app.listen)
app.use("/uploads", express.static("uploads"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
