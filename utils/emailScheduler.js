const cron = require('node-cron');
const Subscriber = require('../models/Subscriber');
const { sendSundayPickupEmail } = require('./mailer');

async function sendSundayEmails() {
    console.log('📧 Starting Sunday pickup email job...');
    try {
        const subscribers = await Subscriber.find({ active: true });
        console.log(`Found ${subscribers.length} active subscribers.`);

        for (const sub of subscribers) {
            try {
                await sendSundayPickupEmail(sub.email);
                console.log(`✅ Sunday email sent to: ${sub.email}`);
            } catch (error) {
                console.error(`❌ Failed Sunday email to ${sub.email}:`, error.message);
            }
            await new Promise((resolve) => setTimeout(resolve, 500));
        }

        console.log('📧 Sunday email job completed!');
        return { sent: subscribers.length };
    } catch (error) {
        console.error('📧 Sunday email job failed:', error);
        throw error;
    }
}

// Local/dev only — Vercel uses Cron Jobs hitting /api/cron/sunday-pickup
function startEmailScheduler() {
    if (process.env.VERCEL) {
        console.log('📧 On Vercel — using Cron Jobs instead of node-cron.');
        return;
    }

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        console.log('⚠️ EMAIL_USER or EMAIL_PASS not set. Email scheduler NOT started.');
        return;
    }

    // Every Sunday at 10:00 AM IST
    cron.schedule('0 10 * * 0', () => {
        console.log('⏰ Cron triggered: Sunday 10:00 AM IST — sending pickup emails...');
        sendSundayEmails();
    }, {
        timezone: 'Asia/Kolkata'
    });

    console.log('📧 Email scheduler started! Sundays at 10:00 AM IST.');
}

module.exports = {
    startEmailScheduler,
    sendSundayEmails,
    sendDailyEmails: sendSundayEmails
};
