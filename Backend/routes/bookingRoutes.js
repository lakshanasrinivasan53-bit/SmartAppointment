const express = require("express");
const Booking = require("../models/Booking");
const Slot = require("../models/Slot");
const router = express.Router();

// Book appointment
router.post("/", async (req, res) => {
  const { name, date, time } = req.body;

  const slot = await Slot.findOne({ date, time, isBooked: false });
  if (!slot) {
    return res.status(400).json({ message: "Slot unavailable" });
  }

  slot.isBooked = true;
  await slot.save();

  const booking = new Booking({ name, date, time });
  await booking.save();

  res.json({ message: "Appointment booked" });
});

// Admin view bookings
router.get("/", async (req, res) => {
  const bookings = await Booking.find();
  res.json(bookings);
});

module.exports = router;