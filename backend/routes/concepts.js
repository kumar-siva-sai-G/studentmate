const express = require('express');
const auth = require('../middleware/auth');
const Concept = require('../models/Concept');

const router = express.Router();

// Get concepts based on level and subject
router.get('/', auth, async (req, res) => {
  const { level, subject } = req.query;
  try {
    const concepts = await Concept.find({ level, subject });
    res.json(concepts);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Get concept by id
router.get('/:id', auth, async (req, res) => {
  try {
    const concept = await Concept.findById(req.params.id);
    if (!concept) return res.status(404).json({ msg: 'Concept not found' });
    res.json(concept);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Create concept (admin only)
router.post('/', auth, async (req, res) => {
  const { title, subject, level, content, videoUrl, diagramUrl } = req.body;
  try {
    const concept = new Concept({ title, subject, level, content, videoUrl, diagramUrl });
    await concept.save();
    res.json(concept);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;