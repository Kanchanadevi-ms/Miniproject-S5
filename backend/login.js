// backend/server.js
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors()); // allow requests from frontend
app.use(bodyParser.json());

// Dummy users (replace with DB later)
const users = [
  { username: "admin", password: "admin123" },
  { username: "user", password: "user123" }
];

// Login API
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (user) {
    res.json({ success: true, message: "✅ Login successful" });
  } else {
    res.json({ success: false, message: "❌ Invalid username or password" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});
