const express = require('express');
const passport = require('passport');
const router = express.Router();
const jwt = require('jsonwebtoken');

// @route   GET /auth/google
// @desc    Authenticate with Google
// @access  Public
router.get('/', passport.authenticate('google', { scope: ['profile', 'email'] }));

// @route   GET /auth/google/callback
// @desc    Google auth callback
// @access  Public
router.get(
  '/callback',
  passport.authenticate('google', { failureRedirect: '/login' }),
  (req, res) => {
    // Create JWT token
    const payload = {
      user: {
        id: req.user.id
      }
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: 3600 },
      (err, token) => {
        if (err) throw err;
        
        // Redirect to frontend with token
        const clientURL = process.env.CLIENT_URL || 'http://localhost:3000';
        console.log('Redirecting to:', `${clientURL}/login?token=${token}`);
        res.redirect(`${clientURL}/login?token=${token}`);
      }
    );
  }
);

module.exports = router;