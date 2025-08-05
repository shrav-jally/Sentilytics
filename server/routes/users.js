const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { registerUser, getUsers, getUserById } = require('../controllers/userController');

// @route   POST api/users
// @desc    Register a user
// @access  Public
router.post('/', registerUser);

// @route   GET api/users
// @desc    Get all users
// @access  Private
router.get('/', auth, getUsers);

// @route   GET api/users/:id
// @desc    Get user by ID
// @access  Private
router.get('/:id', auth, getUserById);

module.exports = router;