const express = require('express');
const Donation = require('../models/Donation');
const jwt = require('jsonwebtoken');

const router = express.Router();

// Middleware to verify token
const auth = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.userId = decoded.userId;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// Create donation
router.post('/', auth, async (req, res) => {
  try {
    const { amount, cause, donorName, donorEmail } = req.body;
    
    const donation = new Donation({
      userId: req.userId,
      amount,
      cause,
      donorName,
      donorEmail
    });
    
    await donation.save();
    res.status(201).json(donation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user donations
router.get('/user', auth, async (req, res) => {
  try {
    const donations = await Donation.find({ userId: req.userId });
    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all donations (admin)
router.get('/', async (req, res) => {
  try {
    const donations = await Donation.find().populate('userId', 'name email');
    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;