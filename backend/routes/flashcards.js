const express = require('express');
const auth = require('../middleware/auth');
const Flashcard = require('../models/Flashcard');

const router = express.Router();

// Get all flashcards for user
router.get('/', auth, async (req, res) => {
  try {
    const flashcards = await Flashcard.find({ user: req.user.id });
    res.json(flashcards);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Create flashcard
router.post('/', auth, async (req, res) => {
  const { front, back, subject, difficulty } = req.body;
  try {
    const flashcard = new Flashcard({
      user: req.user.id,
      front,
      back,
      subject,
      difficulty,
    });
    await flashcard.save();
    res.json(flashcard);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Update flashcard (e.g., after review)
router.put('/:id', auth, async (req, res) => {
  const { front, back, subject, difficulty, reviewCount, nextReview } = req.body;
  try {
    let flashcard = await Flashcard.findById(req.params.id);
    if (!flashcard) return res.status(404).json({ msg: 'Flashcard not found' });
    if (flashcard.user.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });
    flashcard = await Flashcard.findByIdAndUpdate(req.params.id, { front, back, subject, difficulty, reviewCount, nextReview }, { new: true });
    res.json(flashcard);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Delete flashcard
router.delete('/:id', auth, async (req, res) => {
  try {
    let flashcard = await Flashcard.findById(req.params.id);
    if (!flashcard) return res.status(404).json({ msg: 'Flashcard not found' });
    if (flashcard.user.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });
    await Flashcard.findByIdAndRemove(req.params.id);
    res.json({ msg: 'Flashcard removed' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;