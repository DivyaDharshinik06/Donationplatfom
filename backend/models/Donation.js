const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true },
  cause: { type: String, required: true },
  donorName: { type: String, required: true },
  donorEmail: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Donation', donationSchema);