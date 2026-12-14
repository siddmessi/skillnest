require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

connectDB();

const app = express();

// Middlewares
app.use(cors({ origin: process.env.CLIENT_URL })); // sirf hamare frontend ko allow karo
app.use(express.json());                            // req.body ko JSON ki tarah padhne ke liye

// Routes
app.get("/", (req, res) => res.json({ message: "SkillNest API is running" }));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/courses", require("./routes/courseRoutes"));
app.use("/api/enroll", require("./routes/enrollRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
