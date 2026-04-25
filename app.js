const express = require("express");
const app = express();

// Root route
app.get("/", (req, res) => {
  res.send("Hello from backend");
});

// 👉 ADD THIS NEW ROUTE
app.get("/api", (req, res) => {
  res.send("Backend API working");
});

// Server start
app.listen(3000, "0.0.0.0", () => {
  console.log("Server running on port 3000");
});
