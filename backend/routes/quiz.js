const express = require('express');
const router = express.Router();
const db = require('../db/database');
const { authenticateToken, authorizeAdmin } = require('../middleware/auth');

// Generate Quiz based on article (Dynamic Generation Mock)
router.post('/generate/:newsId', authenticateToken, authorizeAdmin, (req, res) => {
    const newsId = req.params.newsId;

    // First, check if the news exists
    db.get('SELECT * FROM news WHERE id = ?', [newsId], (err, news) => {
        if (err) return res.status(500).json({ message: err.message });
        if (!news) return res.status(404).json({ message: 'News article not found' });

        // Generate questions based on news content
        // This is a simple mock generation. In a real app, this might use NLP.
        const questions = [
            {
                question: `What is the main topic of "${news.title}"?`,
                options: [news.category, 'General Knowledge', 'Sports', 'Politics'],
                answer: news.category
            },
            {
                question: `In which category does this article fall?`,
                options: ['Technology', 'World', 'Entertainment', news.category],
                answer: news.category
            }
        ];

        const sql = 'INSERT INTO quizzes (news_id, questions) VALUES (?, ?)';
        db.run(sql, [newsId, JSON.stringify(questions)], function(err) {
            if (err) return res.status(500).json({ message: err.message });
            res.status(201).json({ id: this.lastID, news_id: newsId, questions });
        });
    });
});

// Get quiz by id
router.get('/:id', (req, res) => {
    const sql = 'SELECT * FROM quizzes WHERE id = ?';
    db.get(sql, [req.params.id], (err, row) => {
        if (err) return res.status(500).json({ message: err.message });
        if (!row) return res.status(404).json({ message: 'Quiz not found' });

        const quiz = {
            id: row.id,
            news_id: row.news_id,
            questions: JSON.parse(row.questions)
        };
        res.json(quiz);
    });
});

// Submit quiz results
router.post('/submit', authenticateToken, (req, res) => {
    const { quizId, answers } = req.body;

    db.get('SELECT * FROM quizzes WHERE id = ?', [quizId], (err, row) => {
        if (err) return res.status(500).json({ message: err.message });
        if (!row) return res.status(404).json({ message: 'Quiz not found' });

        const questions = JSON.parse(row.questions);
        let score = 0;
        const results = questions.map((q, index) => {
            const isCorrect = q.answer === answers[index];
            if (isCorrect) score++;
            return {
                question: q.question,
                correctAnswer: q.answer,
                userAnswer: answers[index],
                isCorrect
            };
        });

        res.json({
            score,
            total: questions.length,
            results
        });
    });
});

module.exports = router;
