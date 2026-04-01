const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000; // Azure sets PORT automatically

// Serve static files from /public folder
app.use(express.static(path.join(__dirname, "public")));

// Simple API endpoint to verify backend is working
app.get("/api/status", (req, res) => {
  res.json({
    status: "ok",
    message: "App is running on Azure!",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || "development",
  });
});

// Catch-all: serve index.html for any unknown route
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});