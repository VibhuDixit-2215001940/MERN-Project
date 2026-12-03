const express = require('express');
const router = express.Router();
const User = require('../models/User');

router.get('/Wallet', async function(req, res) {
    try {
        if (!req.session.userId) {
            return res.redirect('/login');
        }
        const userinfo = await User.findById(req.session.userId);
        if (!userinfo) {
            return res.redirect('/login');
        }
        const totalComplaints = userinfo.complaintsCount; // Get the total number of complaints
        const points = totalComplaints * 10; // Points: 10 points per complaint
        const eRupees = totalComplaints * 100; // E-Rupees: 100 INR per complaint
        res.render('wallet/wallet.ejs', {
            user: userinfo,
            totalComplaints,
            points,
            eRupees
        });
    } catch (error) {
        console.error(error);
        // res.status(500).send('Server error');
        res.redirect('/Err');
    }
});
module.exports = router;