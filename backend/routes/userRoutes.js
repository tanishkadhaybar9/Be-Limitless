
const express = require('express');
const { registerUser, loginUser } = require("c:/Users/DELL/OneDrive/Desktop/Be Limitless/backend/controllers/usercontroller"); 
const router = express.Router();

// Register route
router.post('/register', registerUser);

// Login route
router.post('/login', loginUser);

module.exports = router;
