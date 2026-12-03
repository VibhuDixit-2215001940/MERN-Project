const express = require('express');
const router = express.Router();
const Subscriber = require('../models/Subscriber');
const { sendWelcomeEmail } = require('../utils/mailer');
const { sendSundayEmails } = require('../utils/emailScheduler');

router.post('/subscribe', async (req, res) => {
    try {
        const { email } = req.body;

        if (!email || !email.includes('@')) {
            return res.status(400).json({ message: 'Please enter a valid email address.' });
        }

        const normalized = email.toLowerCase().trim();
        const existing = await Subscriber.findOne({ email: normalized });

        if (existing) {
            if (existing.active) {
                return res.status(200).json({ message: 'You are already subscribed!' });
            }
            existing.active = true;
            await existing.save();
            try {
                await sendWelcomeEmail(normalized);
            } catch (mailErr) {
                console.error('Welcome email failed:', mailErr.message);
            }
            return res.status(200).json({ message: 'Welcome back! Subscription reactivated. Check your inbox.' });
        }

        const subscriber = new Subscriber({ email: normalized });
        await subscriber.save();
        console.log('New subscriber:', normalized);

        try {
            await sendWelcomeEmail(normalized);
        } catch (mailErr) {
            console.error('Welcome email failed:', mailErr.message);
        }

        return res.status(201).json({ message: 'Subscribed! A welcome email is on the way.' });
    } catch (error) {
        console.error('Subscription error:', error);
        return res.status(500).json({ message: 'Something went wrong. Please try again.' });
    }
});

router.get('/unsubscribe', async (req, res) => {
    try {
        const { email } = req.query;
        if (!email) return res.send('Invalid unsubscribe link.');

        await Subscriber.findOneAndUpdate(
            { email: email.toLowerCase().trim() },
            { active: false }
        );
        res.send('<h2>You have been unsubscribed from Swipe2Clean notifications.</h2><p>We are sorry to see you go.</p>');
    } catch (error) {
        console.error('Unsubscribe error:', error);
        res.send('Something went wrong. Please try again.');
    }
});

// Vercel Cron: Sundays 10:00 AM IST (= 04:30 UTC)
router.get('/api/cron/sunday-pickup', async (req, res) => {
    const authHeader = req.headers.authorization || '';
    const cronSecret = process.env.CRON_SECRET;
    const isVercelCron = req.headers['x-vercel-cron'] === '1';

    if (cronSecret) {
        if (authHeader !== `Bearer ${cronSecret}` && !isVercelCron) {
            return res.status(401).json({ message: 'Unauthorized' });
        }
    }

    try {
        const result = await sendSundayEmails();
        return res.status(200).json({ ok: true, ...result });
    } catch (error) {
        console.error('Cron sunday-pickup failed:', error);
        return res.status(500).json({ ok: false, message: error.message });
    }
});

module.exports = router;
