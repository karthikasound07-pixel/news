const express = require('express');
const router = express.Router();
const db = require('../db/database');
const { authenticateToken, authorizeAdmin } = require('../middleware/auth');

// Get all news
router.get('/', (req, res) => {
    const { category } = req.query;
    let sql = 'SELECT * FROM news ORDER BY created_at DESC';
    let params = [];

    if (category) {
        sql = 'SELECT * FROM news WHERE category = ? ORDER BY created_at DESC';
        params = [category];
    }

    db.all(sql, params, (err, rows) => {
        if (err) return res.status(500).json({ message: err.message });
        res.json(rows);
    });
});

// Get single news
router.get('/:id', (req, res) => {
    const sql = 'SELECT * FROM news WHERE id = ?';
    db.get(sql, [req.params.id], (err, row) => {
        if (err) return res.status(500).json({ message: err.message });
        if (!row) return res.status(404).json({ message: 'News not found' });
        res.json(row);
    });
});

// Create news (admin only)
router.post('/', authenticateToken, authorizeAdmin, (req, res) => {
    const { title, content, category, image_url } = req.body;
    if (!title || !content || !category) {
        return res.status(400).json({ message: 'Missing required fields' });
    }

    const sql = 'INSERT INTO news (title, content, category, image_url) VALUES (?, ?, ?, ?)';
    db.run(sql, [title, content, category, image_url], function(err) {
        if (err) return res.status(500).json({ message: err.message });
        res.status(201).json({ id: this.lastID, message: 'News created successfully' });
    });
});

// Update news (admin only)
router.put('/:id', authenticateToken, authorizeAdmin, (req, res) => {
    const { title, content, category, image_url } = req.body;
    const sql = 'UPDATE news SET title = ?, content = ?, category = ?, image_url = ? WHERE id = ?';
    db.run(sql, [title, content, category, image_url, req.params.id], function(err) {
        if (err) return res.status(500).json({ message: err.message });
        if (this.changes === 0) return res.status(404).json({ message: 'News not found' });
        res.json({ message: 'News updated successfully' });
    });
});

// Delete news (admin only)
router.delete('/:id', authenticateToken, authorizeAdmin, (req, res) => {
    const sql = 'DELETE FROM news WHERE id = ?';
    db.run(sql, [req.params.id], function(err) {
        if (err) return res.status(500).json({ message: err.message });
        if (this.changes === 0) return res.status(404).json({ message: 'News not found' });
        res.json({ message: 'News deleted successfully' });
    });
});

module.exports = router;
