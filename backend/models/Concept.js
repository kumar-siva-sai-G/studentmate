const mongoose = require('mongoose');

const conceptSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subject: { type: String, required: true },
  level: { type: String, enum: ['beginner', 'intermediate', 'advanced'], required: true },
  content: { type: String, required: true }, // explanation text
  videoUrl: { type: String },
  diagramUrl: { type: String },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Concept', conceptSchema);