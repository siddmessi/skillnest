const express = require("express");
const Course = require("../models/Course");
const Enrollment = require("../models/Enrollment");
const { protect } = require("../middleware/auth");

const router = express.Router();

// ---------- MY ENROLLED COURSES (logged-in user) ----------
router.get("/my", protect, async (req, res) => {
  try {
    // populate("course") = course ki id ki jagah poora course data le aao
    const enrollments = await Enrollment.find({ user: req.user._id })
      .populate("course")
      .sort({ createdAt: -1 });
    res.json(enrollments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------- ENROLL IN A COURSE (logged-in user) ----------
router.post("/:courseId", protect, async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId);
    if (!course) return res.status(404).json({ message: "Course not found" });

    const enrollment = await Enrollment.create({
      user: req.user._id,
      course: course._id,
    });
    res.status(201).json(enrollment);
  } catch (err) {
    // 11000 = MongoDB ka duplicate error (unique index ki wajah se)
    if (err.code === 11000) {
      return res.status(400).json({ message: "You are already enrolled in this course" });
    }
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
