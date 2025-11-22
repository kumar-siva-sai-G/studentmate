const express = require('express');
const auth = require('../middleware/auth');
const Goal = require('../models/Goal');

const router = express.Router();

// Get all goals for user
router.get('/', auth, async (req, res) => {
  try {
    const goals = await Goal.find({ user: req.user.id });
    res.json(goals);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Create goal
router.post('/', auth, async (req, res) => {
  const { title, description, type, targetDate, subtasks } = req.body;
  try {
    const goal = new Goal({
      user: req.user.id,
      title,
      description,
      type,
      targetDate,
      subtasks,
    });
    await goal.save();
    res.json(goal);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Update goal
router.put('/:id', auth, async (req, res) => {
  const { title, description, type, targetDate, status, progress, subtasks } = req.body;
  try {
    let goal = await Goal.findById(req.params.id);
    if (!goal) return res.status(404).json({ msg: 'Goal not found' });
    if (goal.user.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });
    goal = await Goal.findByIdAndUpdate(req.params.id, { title, description, type, targetDate, status, progress, subtasks }, { new: true });
    res.json(goal);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Delete goal
router.delete('/:id', auth, async (req, res) => {
  try {
    let goal = await Goal.findById(req.params.id);
    if (!goal) return res.status(404).json({ msg: 'Goal not found' });
    if (goal.user.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });
    await Goal.findByIdAndRemove(req.params.id);
    res.json({ msg: 'Goal removed' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;