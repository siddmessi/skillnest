const jwt = require("jsonwebtoken");
const User = require("../models/User");

// protect: check karta hai ki request ke saath valid token hai ya nahi
const protect = async (req, res, next) => {
  try {
    // 1. Header se token nikalo. Format: "Bearer <token>"
    const header = req.headers.authorization;
    if (!header || !header.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Not authorized, token missing" });
    }
    const token = header.split(" ")[1];

    // 2. Token verify karo (galat ya expired ho to error throw hoga)
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3. Token ki id se user dhundo (password ke bina) aur req.user mein daalo
    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }
    req.user = user;

    // 4. Aage wale route ko jaane do
    next();
  } catch (err) {
    res.status(401).json({ message: "Not authorized, token invalid" });
  }
};

// adminOnly: protect ke BAAD lagta hai, sirf admin ko jaane deta hai
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") return next();
  return res.status(403).json({ message: "Admin access only" });
};

module.exports = { protect, adminOnly };
