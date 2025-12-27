const express = require("express");
const Slot = require("../models/Slot");
const router = express.Router();

// Create slot (Admin)
router.post("/create", async (req, res) => {
  const slot = new Slot(req.body);
  await slot.save();
  res.json({ message: "Slot created" });
});

// Get available slots
router.get("/:date", async (req, res) => {
  const slots = await Slot.find({ date: req.params.date, isBooked: false });
  res.json(slots);
});

module.exports = router;