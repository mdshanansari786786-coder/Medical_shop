const express = require('express');
const { body, validationResult } = require('express-validator');
const userModel = require('../models/users');
const path = require('path');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');


router.get('/home', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/home.html'));
});


// Render registration page
router.get('/registion_data', (req, res) => {
  res.render('registeration.html');
});

// Registration POST
// ✅ REGISTER
router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const exist = await userModel.findOne({ email });
    if (exist) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    await userModel.create({
      username,
      email,
      password: hashPassword
    });

    res.json({ success: true, message: "Registration successful" });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

router.get('/get_all_users', async (req, res) => {
  try {
    const users = await userModel.find().select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching users', error: err.message });
  }
});

// Render login page
router.get('/login', (req, res) => {
  res.render('login.html');
});

// Login POST

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid email or password" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid email or password" });

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email
      }
    });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});




module.exports = router;
