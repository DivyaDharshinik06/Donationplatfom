const express = require('express');
const DonationPlan = require('../models/DonationPlan');
const jwt = require('jsonwebtoken');

const router = express.Router();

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

// Create donation plan
router.post('/', auth, async (req, res) => {
  try {
    const { cause, amount, frequency, scheduledDate } = req.body;
    
    const plan = new DonationPlan({
      userId: req.userId,
      cause,
      amount,
      frequency,
      scheduledDate: new Date(scheduledDate),
      nextExecution: new Date(scheduledDate)
    });
    
    await plan.save();
    res.status(201).json(plan);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user's donation plans
router.get('/', auth, async (req, res) => {
  try {
    const plans = await DonationPlan.find({ userId: req.userId });
    res.json(plans);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update donation plan
router.put('/:id', auth, async (req, res) => {
  try {
    const plan = await DonationPlan.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      req.body,
      { new: true }
    );
    if (!plan) {
      return res.status(404).json({ message: 'Plan not found' });
    }
    res.json(plan);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete donation plan
router.delete('/:id', auth, async (req, res) => {
  try {
    const plan = await DonationPlan.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!plan) {
      return res.status(404).json({ message: 'Plan not found' });
    }
    res.json({ message: 'Plan deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;