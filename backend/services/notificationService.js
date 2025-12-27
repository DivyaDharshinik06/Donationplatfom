const DonationPlan = require('../models/DonationPlan');
const Donation = require('../models/Donation');

// Simple notification function (in production, use email service like SendGrid)
const sendNotification = (user, plan) => {
  console.log(`🔔 Notification: Time to donate $${plan.amount} to ${plan.cause}!`);
  // In production, implement email/SMS notification here
};

// Check for due donations and send notifications
const checkDueDonations = async () => {
  try {
    const now = new Date();
    const duePlans = await DonationPlan.find({
      isActive: true,
      nextExecution: { $lte: now }
    }).populate('userId');

    for (const plan of duePlans) {
      // Send notification
      sendNotification(plan.userId, plan);
      
      // Auto-execute donation (optional)
      const donation = new Donation({
        userId: plan.userId._id,
        amount: plan.amount,
        cause: plan.cause,
        donorName: plan.userId.name,
        donorEmail: plan.userId.email
      });
      
      await donation.save();
      
      // Update next execution date based on frequency
      let nextExecution = new Date(plan.nextExecution);
      switch (plan.frequency) {
        case 'weekly':
          nextExecution.setDate(nextExecution.getDate() + 7);
          break;
        case 'monthly':
          nextExecution.setMonth(nextExecution.getMonth() + 1);
          break;
        case 'yearly':
          nextExecution.setFullYear(nextExecution.getFullYear() + 1);
          break;
        default: // one-time
          plan.isActive = false;
      }
      
      plan.lastExecuted = now;
      plan.nextExecution = nextExecution;
      await plan.save();
      
      console.log(`✅ Auto-donation executed: $${plan.amount} to ${plan.cause}`);
    }
  } catch (error) {
    console.error('Error checking due donations:', error);
  }
};

// Run every hour (in production, use a proper cron job)
setInterval(checkDueDonations, 60 * 60 * 1000);

module.exports = { checkDueDonations };