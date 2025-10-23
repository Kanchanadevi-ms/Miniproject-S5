const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// Temporary in-memory array for bookings
let bookings = [];

// POST endpoint to create a booking
app.post("/book", (req, res) => {
  const booking = req.body;
  bookings.push(booking);
  console.log("New booking received:", booking);
  res.status(201).json({ message: "Booking created successfully", booking });
});

// GET endpoint to fetch all bookings
app.get("/bookings", (req, res) => {
  res.json(bookings);
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
