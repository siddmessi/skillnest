const mongoose = require("mongoose");

// MongoDB Atlas se connect karne ka function
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1); // DB ke bina app chalane ka fayda nahi
  }
};

module.exports = connectDB;
