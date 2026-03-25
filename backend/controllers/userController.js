// backend/controllers/userController.js

// Dummy Register Controller
exports.registerUser = (req, res) => {
    console.log('✅ Received register data:', req.body);
    res.status(201).json({ message: 'Dummy user registered successfully' });
};

// Dummy Login Controller
exports.loginUser = (req, res) => {
    console.log('✅ Received login data:', req.body);
    res.status(200).json({ message: 'Dummy user logged in successfully' });
};
