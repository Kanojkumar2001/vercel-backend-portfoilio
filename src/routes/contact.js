const express = require('express');
const ContactMessage = require('../models/ContactMessage');

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { name, email, phone, message } = req.body || {};
    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Name, email and message are required' });
    }
    const saved = await ContactMessage.create({ name, email, phone, message });
    res.status(201).json({ success: true, id: saved._id });
  } catch (e) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;


