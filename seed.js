require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User = require('./models/User');
const Event = require('./models/Event');
const Post = require('./models/Post');
const Complain = require('./models/Complain');
const Feedback = require('./models/Feedback');
const BusinessUser = require('./models/BusinessUser');
const Subscriber = require('./models/Subscriber');

async function seed() {
    if (!process.env.MONGO_URL) {
        throw new Error('MONGO_URL is not set');
    }

    await mongoose.connect(process.env.MONGO_URL);
    console.log('MongoDB connected for seeding.');

    await Promise.all([
        User.deleteMany({}),
        Event.deleteMany({}),
        Post.deleteMany({}),
        Complain.deleteMany({}),
        Feedback.deleteMany({}),
        BusinessUser.deleteMany({}),
        Subscriber.deleteMany({})
    ]);

    const passwordHash = await bcrypt.hash('Demo@1234', 10);

    const users = await User.insertMany([
        {
            username: 'demo',
            email: 'demo@swipe2clean.com',
            fname: 'Demo',
            lname: 'User',
            password: passwordHash,
            lastLogin: new Date(),
            image: '/images/default.png',
            complaintsCount: 8,
            pointsEarned: 80,
            eRupees: 800
        },
        {
            username: 'anita',
            email: 'anita@swipe2clean.com',
            fname: 'Anita',
            lname: 'Sharma',
            password: passwordHash,
            lastLogin: new Date(Date.now() - 86400000),
            image: '/images/default.png',
            complaintsCount: 12,
            pointsEarned: 120,
            eRupees: 1200
        },
        {
            username: 'rahul',
            email: 'rahul@swipe2clean.com',
            fname: 'Rahul',
            lname: 'Verma',
            password: passwordHash,
            lastLogin: new Date(Date.now() - 2 * 86400000),
            image: '/images/default.png',
            complaintsCount: 5,
            pointsEarned: 50,
            eRupees: 500
        },
        {
            username: 'priya',
            email: 'priya@swipe2clean.com',
            fname: 'Priya',
            lname: 'Singh',
            password: passwordHash,
            lastLogin: new Date(Date.now() - 3 * 86400000),
            image: '/images/default.png',
            complaintsCount: 15,
            pointsEarned: 150,
            eRupees: 1500
        },
        {
            username: 'arjun',
            email: 'arjun@swipe2clean.com',
            fname: 'Arjun',
            lname: 'Mehta',
            password: passwordHash,
            lastLogin: new Date(Date.now() - 4 * 86400000),
            image: '/images/default.png',
            complaintsCount: 3,
            pointsEarned: 30,
            eRupees: 300
        }
    ]);

    const [demo, anita, rahul, priya, arjun] = users;

    await User.updateOne({ _id: demo._id }, {
        $set: {
            followers: [anita._id, rahul._id],
            following: [priya._id, arjun._id]
        }
    });

    await Event.insertMany([
        {
            name: 'Colony Clean-up Drive',
            date: new Date('2026-12-15'),
            location: 'Sector 15, Noida',
            description: 'Community clean-up with gloves, bags, and segregation guidance.',
            venue: 'Sector 15 Community Park',
            price: 0
        },
        {
            name: 'E-Waste Collection Camp',
            date: new Date('2026-12-22'),
            location: 'Connaught Place, Delhi',
            description: 'Drop old phones, chargers, and batteries for safe recycling.',
            venue: 'CP Central Plaza',
            price: 50
        },
        {
            name: 'Plastic-Free Awareness Walk',
            date: new Date('2027-01-05'),
            location: 'Marine Drive, Mumbai',
            description: 'Morning walk with volunteers promoting plastic alternatives.',
            venue: 'Marine Drive Promenade',
            price: 0
        },
        {
            name: 'Composting Workshop',
            date: new Date('2027-01-12'),
            location: 'Indiranagar, Bengaluru',
            description: 'Learn home composting for wet waste in apartments.',
            venue: 'Green Hub Studio',
            price: 100
        }
    ]);

    await Post.insertMany([
        {
            userId: anita._id,
            content: 'Finished a morning clean-up near the park. Separated plastic and wet waste!',
            image: '/images/default.png',
            likes: 24,
            shares: 3,
            comments: [
                { userId: demo._id, comment: 'Great work Anita!' },
                { userId: rahul._id, comment: 'Inspiring — joining next week.' }
            ]
        },
        {
            userId: rahul._id,
            content: 'Reported overflowing bins on MG Road. Municipality truck arrived in 40 mins.',
            likes: 18,
            shares: 2,
            comments: [
                { userId: priya._id, comment: 'This is how the system should work.' }
            ]
        },
        {
            userId: priya._id,
            content: 'Started home composting. First batch of soil ready for balcony plants.',
            likes: 31,
            shares: 5,
            comments: []
        },
        {
            userId: demo._id,
            content: 'Demo account checking in — Swipe2Clean feed looks good with sample posts.',
            likes: 7,
            shares: 1,
            comments: [
                { userId: arjun._id, comment: 'Welcome to the community!' }
            ]
        },
        {
            userId: arjun._id,
            content: 'Volunteered at the e-waste camp. Collected 12kg of old chargers and cables.',
            likes: 14,
            shares: 2,
            comments: []
        }
    ]);

    await Complain.insertMany([
        {
            wastetype: 'Plastic',
            comment: 'Plastic bags dumped near the apartment gate.',
            phoneno: '9876543210',
            email: 'anita@swipe2clean.com',
            address: 'Flat 12B, Green Residency, Sector 15, Noida',
            createdAt: new Date(Date.now() - 1 * 86400000)
        },
        {
            wastetype: 'Organic',
            comment: 'Wet waste not collected for 2 days.',
            phoneno: '9876501234',
            email: 'rahul@swipe2clean.com',
            address: 'Lane 4, MG Road, Delhi',
            createdAt: new Date(Date.now() - 2 * 86400000)
        },
        {
            wastetype: 'E-Waste',
            comment: 'Broken electronics left on the footpath.',
            phoneno: '9811122233',
            email: 'priya@swipe2clean.com',
            address: 'Block C, Indiranagar, Bengaluru',
            createdAt: new Date(Date.now() - 3 * 86400000)
        },
        {
            wastetype: 'Mixed',
            comment: 'Overflowing community bin near the market.',
            phoneno: '9998887776',
            email: 'demo@swipe2clean.com',
            address: 'Main Market, Sector 18, Noida',
            createdAt: new Date(Date.now() - 4 * 86400000)
        },
        {
            wastetype: 'Construction',
            comment: 'Debris blocking the drainage line after renovation.',
            phoneno: '9123456780',
            email: 'arjun@swipe2clean.com',
            address: 'House 221, Andheri West, Mumbai',
            createdAt: new Date(Date.now() - 5 * 86400000)
        }
    ]);

    await Feedback.insertMany([
        {
            userr: 'Neha Kapoor',
            uemail: 'neha@example.com',
            ucomment: 'Love the wallet rewards. Pickup alerts are super useful!'
        },
        {
            userr: 'Vikram Joshi',
            uemail: 'vikram@example.com',
            ucomment: 'Leaderboard motivates our colony to stay cleaner.'
        },
        {
            userr: 'Sana Ali',
            uemail: 'sana@example.com',
            ucomment: 'Please add more evening clean-up events.'
        }
    ]);

    await BusinessUser.create([
        {
            username: 'recycleco',
            password: 'Demo@1234',
            purchases: 42,
            sales: 38,
            profit: 12600,
            lastLogin: new Date()
        },
        {
            username: 'greenmart',
            password: 'Demo@1234',
            purchases: 27,
            sales: 31,
            profit: 8400,
            lastLogin: new Date(Date.now() - 86400000)
        }
    ]);

    await Subscriber.insertMany([
        { email: 'demo@swipe2clean.com', active: true },
        { email: 'anita@swipe2clean.com', active: true },
        { email: 'news@example.com', active: true }
    ]);

    console.log('Seed complete.');
    console.log('--- Demo logins (password for all users/business: Demo@1234) ---');
    console.log('User: demo / Demo@1234');
    console.log('User: anita / Demo@1234');
    console.log('Business: recycleco / Demo@1234');
    console.log('Admin: admin / admin (hardcoded in app)');
}

seed()
    .catch((err) => {
        console.error('Seed failed:', err);
        process.exitCode = 1;
    })
    .finally(async () => {
        await mongoose.connection.close();
    });
