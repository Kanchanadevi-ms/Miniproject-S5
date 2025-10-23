<<<<<<< HEAD
=======
// server.js
>>>>>>> e89c265ebda9ca5fdb2303bba6f4a82a21f15cb0
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
<<<<<<< HEAD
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

=======
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Dummy in-memory storage (later you can connect DB like MongoDB/MySQL)
let bookings = [];

// Routes
app.get("/", (req, res) => {
  res.send("✅ Hotel Booking Backend is running!");
});

// POST booking request
app.post("/api/book", (req, res) => {
  const { hotelName, userName, checkIn, checkOut, guests } = req.body;

  if (!hotelName || !userName || !checkIn || !checkOut || !guests) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const newBooking = {
    id: bookings.length + 1,
    hotelName,
    userName,
    checkIn,
    checkOut,
    guests,
  };

  bookings.push(newBooking);

  res.status(201).json({
    message: "Booking successful!",
    booking: newBooking,
  });
});

// GET all bookings
app.get("/api/bookings", (req, res) => {
  res.json(bookings);
});

// Start server
>>>>>>> e89c265ebda9ca5fdb2303bba6f4a82a21f15cb0
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
