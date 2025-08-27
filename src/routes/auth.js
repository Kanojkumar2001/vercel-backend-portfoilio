const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    // Accept both frontend variants
    const {
      name,
      email,
      password,
      phone = '',
      bio = '',
      username, // ignored
      firstName,
      lastName,
    } = req.body || {};

    const computedName = name || [firstName, lastName].filter(Boolean).join(' ').trim();
    if (!computedName || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required' });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: 'Email already registered' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name: computedName, email, passwordHash, phone, bio });

    const token = jwt.sign({ sub: user._id, email: user.email }, process.env.JWT_SECRET || 'dev_secret', {
      expiresIn: '7d',
    });

    res.status(201).json({
      user: { id: user._id, name: user.name, email: user.email, phone: user.phone, bio: user.bio },
      token,
    });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ sub: user._id, email: user.email }, process.env.JWT_SECRET || 'dev_secret', {
      expiresIn: '7d',
    });

    res.json({ user: { id: user._id, name: user.name, email: user.email, phone: user.phone, bio: user.bio }, token });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/auth/me
router.get('/me', requireAuth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('_id name email phone bio');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ user: { id: user._id, name: user.name, email: user.email, phone: user.phone, bio: user.bio } });
  } catch (e) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/auth/logout (stateless)
router.post('/logout', requireAuth, (req, res) => {
  res.json({ success: true });
});

module.exports = router;




