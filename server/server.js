// Load environment variables
require('dotenv').config();
const fs = require('fs');
const path = require('path');
// Ensure we load server/.env explicitly (nodemon runs from project root)
const serverEnvPath = path.join(__dirname, '.env');
if (fs.existsSync(serverEnvPath)) {
  require('dotenv').config({ path: serverEnvPath });
}
// Fallback to root .env if still missing vars
if ((!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET || !process.env.MONGO_URI)) {
  const rootEnv = path.join(__dirname, '..', '.env');
  if (fs.existsSync(rootEnv)) {
    require('dotenv').config({ path: rootEnv });
  }
}
// Minimal debug (no secrets)
if (!process.env.MONGO_URI) {
  console.warn('[Init] MONGO_URI missing after env load.');
}
if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
  console.warn('[OAuth] Google credentials still missing after env load.');
}

const express = require('express');
const cors = require('cors');
const session = require('express-session');
const passport = require('passport');
const connectDB = require('./config/db');

// Initialize app
const app = express();

// Connect Database
connectDB().catch(err => {
  console.error('Failed to connect to database. Exiting...');
  process.exit(1);
});

// Body parser
app.use(express.json({ extended: false }));

// CORS
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));

// Sessions (required for Passport)
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'keyboard cat',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false }
  })
);

// Passport config (get hasGoogleCreds flag)
const { hasGoogleCreds } = require('./config/passport');
app.use(passport.initialize());
app.use(passport.session());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/auth/google', require('./routes/googleAuth'));
// app.use('/api/compare', require('./routes/compare')); // Uncomment when implemented

// Serve static assets in production
if (process.env.NODE_ENV === 'production') {
  const clientBuildPath = path.join(__dirname, 'client', 'build');
  app.use(express.static(clientBuildPath));

  app.get('*', (req, res) => {
    res.sendFile(path.join(clientBuildPath, 'index.html'));
  });
}

// Add a simple health & config status endpoint early
app.get('/health', (req, res) => {
  res.json({ status: 'ok', oauthReady: hasGoogleCreds, mongoConfigured: !!process.env.MONGO_URI });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));