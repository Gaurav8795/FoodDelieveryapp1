const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Placeholder for user routes
router.get('/profile', authMiddleware, (req, res) => {
  res.json({ message: 'User profile route' });
});

module.exports = router;
