const express = require("express");

const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Welcome to my first Node.js App 🚀");
  console.log("Server is running on port 3000");
});

app.get("/about", (req, res) => {
  res.send("This is the About Page");
  console.log("About page accessed");
});

app.get("/api", (req, res) => {
  res.json({
    message: "Hello from API",
    success: true
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});