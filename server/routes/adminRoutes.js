const express = require("express");
const Course = require("../models/Course");
const Enrollment = require("../models/Enrollment");
const User = require("../models/User");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

// ---------- DASHBOARD STATS (sirf admin) ----------
// countDocuments() = collection mein kitne documents hain
router.get("/stats", protect, adminOnly, async (req, res) => {
  try {
    const [courses, enrollments, users] = await Promise.all([
      Course.countDocuments(),
      Enrollment.countDocuments(),
      User.countDocuments(),
    ]);
    res.json({ courses, enrollments, users });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
