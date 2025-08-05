const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getLoggedInUser, loginUser } = require('../controllers/authController');

// @route   GET api/auth
// @desc    Get logged in user
// @access  Private
router.get('/', auth, getLoggedInUser);

// @route   POST api/auth
// @desc    Auth user & get token
// @access  Public
router.post('/', loginUser);

module.exports = router;