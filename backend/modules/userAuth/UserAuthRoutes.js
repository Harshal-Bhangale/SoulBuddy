const express = require('express');

// ✅ Import protect middleware from utils
const { protect } = require('../../utils/tokenUtils');

// Import controller functions
const { signup, login, getProfile } = require('./UserAuthController');

const router = express.Router();

// Routes

// User registration (Signup)
router.post('/signup', signup);

// User login
router.post('/login', login);

// Protected route — only accessible with valid JWT
router.get('/profile', protect, getProfile);

module.exports = router;
