const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const donationRoutes = require('./routes/donations');
const donationPlanRoutes = require('./routes/donationPlans');
const { checkDueDonations } = require('./services/notificationService');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/donation_platform')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/donations', donationRoutes);
app.use('/api/donation-plans', donationPlanRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Donation Platform API' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  // Start notification service
  checkDueDonations();
});