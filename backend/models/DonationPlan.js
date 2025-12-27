const mongoose = require('mongoose');

const donationPlanSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  cause: { type: String, required: true },
  amount: { type: Number, required: true },
  frequency: { type: String, enum: ['one-time', 'weekly', 'monthly', 'yearly'], required: true },
  scheduledDate: { type: Date, required: true },
  isActive: { type: Boolean, default: true },
  lastExecuted: { type: Date },
  nextExecution: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('DonationPlan', donationPlanSchema);