const express = require('express');
const Profile = require('../models/Profile');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// Get current user's profile (creates one if missing)
router.get('/', requireAuth, async (req, res) => {
  try {
    let profile = await Profile.findOne({ user: req.user.id });
    if (!profile) {
      profile = await Profile.create({ user: req.user.id, skills: [], education: { tenth: {}, twelfth: {}, btech: {} } });
    }
    res.json({ profile });
  } catch (e) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Upsert profile
router.put('/', requireAuth, async (req, res) => {
  try {
    const update = req.body || {};
    const profile = await Profile.findOneAndUpdate(
      { user: req.user.id },
      { $set: { ...update, user: req.user.id } },
      { upsert: true, new: true }
    );
    res.json({ profile });
  } catch (e) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;


