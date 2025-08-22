const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// REGISTER
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role, base } = req.body;

    // check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // hash password
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // create user
    const user = await User.create({
      name,
      email,
      passwordHash,
      role,
      base
    });

    // generate token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.status(201).json({
      token,
      user: { name: user.name, email: user.email, role: user.role, base: user.base }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// LOGIN
router.post('/login', async (req, res) => {
  try {
    console.log("Current DB:", mongoose.connection.name);   // 👈 check DB
    console.log("Collections:", Object.keys(mongoose.connection.collections)); // 👈 list collections

    const { email, password } = req.body;

    const user = await User.findOne({ email });
    console.log("User found:", user);

    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.json({
      token,
      user: { name: user.name, email: user.email, role: user.role, base: user.base }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
