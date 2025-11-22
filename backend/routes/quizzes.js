const express = require('express');
const auth = require('../middleware/auth');
const Quiz = require('../models/Quiz');

const router = express.Router();

// Get quizzes based on difficulty (personalized)
router.get('/', auth, async (req, res) => {
  const { difficulty } = req.query;
  try {
    const quizzes = await Quiz.find({ difficulty });
    res.json(quizzes);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Get quiz by id
router.get('/:id', auth, async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ msg: 'Quiz not found' });
    res.json(quiz);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Create quiz (admin only, for now public)
router.post('/', auth, async (req, res) => {
  const { title, subject, difficulty, questions } = req.body;
  try {
    const quiz = new Quiz({ title, subject, difficulty, questions });
    await quiz.save();
    res.json(quiz);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;