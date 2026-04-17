const express = require('express');
const router = express.Router();
const db = require('../db/database');
const { authenticateToken } = require('../middleware/auth');

// Get user profile
router.get('/profile', authenticateToken, (req, res) => {
    const sql = 'SELECT id, name, email, role FROM users WHERE id = ?';
    db.get(sql, [req.user.id], (err, user) => {
        if (err) return res.status(500).json({ message: err.message });
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json(user);
    });
});

module.exports = router;
