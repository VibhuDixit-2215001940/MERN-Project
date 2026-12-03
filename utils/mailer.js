const nodemailer = require('nodemailer');
const {
    getWelcomeEmailHTML,
    getSundayPickupEmailHTML
} = require('./emailTemplates');

function getTransporter() {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        return null;
    }
    return nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });
}

async function sendWelcomeEmail(subscriberEmail) {
    const transporter = getTransporter();
    if (!transporter) {
        console.log('⚠️ EMAIL_USER/EMAIL_PASS missing — welcome email skipped.');
        return false;
    }

    await transporter.sendMail({
        from: `"Swipe2Clean" <${process.env.EMAIL_USER}>`,
        to: subscriberEmail,
        subject: '🎉 Welcome to Swipe2Clean Notifications!',
        html: getWelcomeEmailHTML(subscriberEmail)
    });
    return true;
}

async function sendSundayPickupEmail(subscriberEmail) {
    const transporter = getTransporter();
    if (!transporter) {
        console.log('⚠️ EMAIL_USER/EMAIL_PASS missing — pickup email skipped.');
        return false;
    }

    await transporter.sendMail({
        from: `"Swipe2Clean" <${process.env.EMAIL_USER}>`,
        to: subscriberEmail,
        subject: '🚛 Sunday Alert: Nagar Nigam Pickup Truck Is Coming!',
        html: getSundayPickupEmailHTML(subscriberEmail)
    });
    return true;
}

module.exports = {
    getTransporter,
    sendWelcomeEmail,
    sendSundayPickupEmail
};
