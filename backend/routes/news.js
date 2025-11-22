const express = require('express');
const auth = require('../middleware/auth');
const News = require('../models/News');

const router = express.Router();

// Get news based on level and subject
router.get('/', auth, async (req, res) => {
  const { level, subject } = req.query;
  try {
    const news = await News.find({ level, subject }).sort({ publishedAt: -1 });
    res.json(news);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Get news by id
router.get('/:id', auth, async (req, res) => {
  try {
    const newsItem = await News.findById(req.params.id);
    if (!newsItem) return res.status(404).json({ msg: 'News not found' });
    res.json(newsItem);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Create news (admin only)
router.post('/', auth, async (req, res) => {
  const { title, content, subject, level } = req.body;
  try {
    const news = new News({ title, content, subject, level });
    await news.save();
    res.json(news);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;