const express = require('express');
require('dotenv').config();
const app = express();
const path = require('path');
const ejsMate = require('ejs-mate');
const methodOverride = require('method-override');
const mongoose = require('mongoose');
const session = require('express-session');
const loginRoutes = require('./routes/login');
const YourPostRoutes = require('./routes/yourpost');
const eventsRoutes = require('./routes/events');
const walletRoutes = require('./routes/wallet');
const complainRoutes = require('./routes/complain');
const leaderboardRoutes = require('./routes/leaderboard');
const postRoutes = require('./routes/search');
const businessRoutes = require('./routes/business');
const adminRoutes = require('./routes/admin');
const feedbackRoutes = require('./routes/feedback');
const sanitizationRoutes = require('./routes/sanitization');
const desposalRoutes = require('./routes/desposal');
const newsletterRoutes = require('./routes/newsletter');
const { startEmailScheduler } = require('./utils/emailScheduler');
const bodyParser = require('body-parser');
const cors = require('cors');
const MongoStore = require('connect-mongo');
const helmet = require('helmet');

const isVercel = Boolean(process.env.VERCEL);
const mongoUrl = process.env.MONGO_URL;
const sessionSecret = process.env.SESSION_SECRET || 'dev-session-secret';

app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: [
                "'self'",
                "'unsafe-inline'",
                "https://*.fontawesome.com",
                "https://cdn.jsdelivr.net"
            ],
            styleSrc: [
                "'self'",
                "'unsafe-inline'",
                "https://fonts.googleapis.com",
                "https://cdn.jsdelivr.net",
                "https://*.fontawesome.com"
            ],
            fontSrc: [
                "'self'",
                "https://fonts.gstatic.com",
                "https://*.fontawesome.com"
            ],
            imgSrc: ["'self'", "data:", "https:"],
            connectSrc: [
                "'self'",
                "https://*.fontawesome.com"
            ],
        },
    },
}));
app.use(cors());
app.set('trust proxy', 1); // Essential for Azure/Heroku/Render/Vercel
app.use(methodOverride('_method'));
app.engine('ejs', ejsMate);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

if (mongoUrl) {
    mongoose.connect(mongoUrl)
        .then(() => {
            console.log('Connected to MongoDB');
            if (!isVercel) {
                startEmailScheduler();
            }
        })
        .catch(err => console.error('MongoDB connection error:', err));
} else {
    console.error('MONGO_URL is not set');
}

app.use(express.urlencoded({ extended: false }));

const sessionOptions = {
    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: isVercel || process.env.RENDER === 'true',
        sameSite: 'lax',
        maxAge: 1000 * 60 * 60 * 24 * 7
    }
};

if (mongoUrl) {
    sessionOptions.store = MongoStore.create({
        mongoUrl,
        collectionName: 'sessions',
        ttl: 14 * 24 * 60 * 60
    });
    console.log('Session store initialized with MongoDB');
}

app.use(session(sessionOptions));

app.use('/posts', postRoutes);
app.use('/home', loginRoutes);
app.use(loginRoutes);
app.use(YourPostRoutes);
app.use(eventsRoutes);
app.use('/events', eventsRoutes);
app.use(walletRoutes);
app.use('/wallet', walletRoutes);
app.use(complainRoutes);
app.use('/compalin', complainRoutes);
app.use(leaderboardRoutes);
app.use('/leaderboard', leaderboardRoutes);
app.use(businessRoutes);
app.use(adminRoutes);
app.use(feedbackRoutes);
app.use(sanitizationRoutes);
app.use(desposalRoutes);
app.use(newsletterRoutes);

app.get('/', (req, res) => {
    res.render('home/index');
});

app.get('/Err', (req, res) => {
    res.render('404/index');
});

app.get('*', (req, res) => {
    res.render('404/index');
});

// Vercel needs the Express app exported as a serverless handler.
// Local/dev still listens on a port.
module.exports = app;

if (!isVercel && require.main === module) {
    const port = process.env.PORT || 8000;
    app.listen(port, '0.0.0.0', () => {
        console.log(`Server running on port ${port}`);
    });
}
