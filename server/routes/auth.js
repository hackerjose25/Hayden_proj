const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// SAMPLE NORMAL AUTH (any name + email, password: 1234, role: student | hod | admin)
async function handleSampleAuth(req, res) {
  const { name, email, password, role } = req.body;
  const trimmedName = (name || "").trim();
  const trimmedEmail = (email || "").trim().toLowerCase();
  const userRole = ["student", "hod", "admin"].includes(role) ? role : "student";

  if (!trimmedName || !trimmedEmail) {
    return res.status(400).json({ message: "Please enter both name and email." });
  }

  if (password !== "1234") {
    return res.status(401).json({ message: "Invalid password. Please use 1234." });
  }

  try {
    let userId = `sample-${userRole}-${Date.now()}`;

    if (mongoose.connection.readyState === 1) {
      let user = await User.findOne({ email: trimmedEmail });
      if (!user) {
        const hashedPassword = await bcrypt.hash("1234", 10);
        user = new User({
          name: trimmedName,
          email: trimmedEmail,
          password: hashedPassword,
          role: userRole,
        });
        await user.save();
      } else {
        user.name = trimmedName;
        user.role = userRole;
        await user.save();
      }
      userId = user._id;
    }

    const token = jwt.sign(
      { id: userId, role: userRole, email: trimmedEmail, name: trimmedName },
      process.env.JWT_SECRET || "campus-360-sample-secret",
      { expiresIn: "1d" }
    );

    return res.json({
      token,
      message: "Login successful",
      user: { name: trimmedName, email: trimmedEmail, role: userRole },
    });
  } catch (err) {
    console.error("SAMPLE LOGIN ERROR:", err);
    return res.status(500).json({ message: "Server error during login." });
  }
}

router.post("/sample-login", handleSampleAuth);
router.post("/register", handleSampleAuth);

// LOGIN
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {

    const user = await User.findOne({ email });

    // USER NOT FOUND
    if (!user) {
      return res.status(400).json({ message: "User not registered" });
    }

    // PASSWORD CHECK
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    // CREATE TOKEN
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      message: "Login successful"
    });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;