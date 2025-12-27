const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");
const router = express.Router();

// Create admin (run once)
router.post("/register", async (req, res) => {
  const hashed = await bcrypt.hash(req.body.password, 10);
  const admin = new Admin({ username: req.body.username, password: hashed });
  await admin.save();
  res.json({ message: "Admin created" });
});

// Login
router.post("/login", async (req, res) => {
  const admin = await Admin.findOne({ username: req.body.username });
  if (!admin) return res.status(400).json({ message: "Invalid user" });

  const valid = await bcrypt.compare(req.body.password, admin.password);
  if (!valid) return res.status(400).json({ message: "Wrong password" });

  const token = jwt.sign({ id: admin._id }, "secret");
  res.json({ token });
});

module.exports = router;