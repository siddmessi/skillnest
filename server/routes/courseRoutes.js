const express = require("express");
const Course = require("../models/Course");
const Enrollment = require("../models/Enrollment");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

// ---------- GET ALL COURSES (public) ----------
// Search aur filter support: /api/courses?search=react&category=Web
router.get("/", async (req, res) => {
  try {
    const { search, category } = req.query;
    const filter = {};

    if (search) filter.title = { $regex: search, $options: "i" }; // i = capital/small farak nahi
    if (category) filter.category = category;

    const courses = await Course.find(filter).sort({ createdAt: -1 });
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------- GET ONE COURSE (public) ----------
router.get("/:id", async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json(course);
  } catch (err) {
    // galat id format hone par bhi yahin aayega
    res.status(404).json({ message: "Course not found" });
  }
});

// ---------- CREATE COURSE (sirf admin) ----------
// protect = login hona chahiye, adminOnly = role admin hona chahiye
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json(course);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ---------- UPDATE COURSE (sirf admin) ----------
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    // new: true = update hone ke BAAD wala course wapas do
    // runValidators: true = schema ke rules update par bhi lagao
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json(course);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ---------- DELETE COURSE (sirf admin) ----------
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) return res.status(404).json({ message: "Course not found" });

    // Is course ki saari enrollments bhi hata do, warna dashboard mein khali entries aayengi
    await Enrollment.deleteMany({ course: req.params.id });

    res.json({ message: "Course deleted" });
  } catch (err) {
    res.status(400).json({ message: "Invalid course id" });
  }
});

module.exports = router;
