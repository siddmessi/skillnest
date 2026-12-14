// Demo data banane ke liye: admin, test user aur sample courses
// Chalane ka tareeka: npm run seed
require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");
const Course = require("./models/Course");
const Enrollment = require("./models/Enrollment");

const courses = [
  { title: "HTML & CSS Basics", description: "Learn to build clean, responsive web pages from scratch.", instructor: "Aisha Khan", category: "Web", duration: "3 weeks", level: "Beginner", price: 499 },
  { title: "JavaScript Essentials", description: "Core JavaScript: variables, functions, DOM and async code.", instructor: "Rohan Mehta", category: "Web", duration: "4 weeks", level: "Beginner", price: 699 },
  { title: "React for Beginners", description: "Build interactive UIs with components, state and hooks.", instructor: "Neha Sharma", category: "Web", duration: "5 weeks", level: "Intermediate", price: 999 },
  { title: "Node.js & Express", description: "Create REST APIs with authentication and MongoDB.", instructor: "Vikram Singh", category: "Backend", duration: "5 weeks", level: "Intermediate", price: 1199 },
  { title: "UI/UX Design Fundamentals", description: "Wireframes, user flows and design thinking using Figma.", instructor: "Priya Nair", category: "Design", duration: "4 weeks", level: "Beginner", price: 799 },
  { title: "Python for Data Analysis", description: "Pandas, charts and simple analysis for beginners.", instructor: "Arjun Rao", category: "Data", duration: "6 weeks", level: "Beginner", price: 899 },
  { title: "Public Speaking Workshop", description: "A short hands-on workshop to speak with confidence.", instructor: "Meera Joshi", category: "Soft Skills", duration: "1 week", level: "Beginner", price: 299 },
  { title: "Git & GitHub Workshop", description: "Version control, branches and pull requests in a day.", instructor: "Karan Verma", category: "Tools", duration: "2 days", level: "Beginner", price: 199 },
];

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected. Seeding...");

    // Purane courses aur enrollments hata do (users nahi hataye)
    await Enrollment.deleteMany();
    await Course.deleteMany();
    await Course.insertMany(courses);
    console.log(`${courses.length} courses added`);

    // Admin aur test user sirf tab banao jab pehle se na ho
    const demoUsers = [
      { name: "Admin", email: "admin@skillnest.com", password: "admin123", role: "admin" },
      { name: "Student", email: "student@skillnest.com", password: "student123", role: "user" },
    ];
    for (const u of demoUsers) {
      const exists = await User.findOne({ email: u.email });
      if (!exists) {
        await User.create(u); // create() se password hash ho jata hai
        console.log(`Created ${u.role}: ${u.email}`);
      } else {
        console.log(`Already exists: ${u.email}`);
      }
    }

    console.log("Seeding done");
    process.exit(0);
  } catch (err) {
    console.error("Seed failed:", err.message);
    process.exit(1);
  }
};

run();
