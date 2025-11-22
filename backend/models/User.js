const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  educationLevel: { type: String, required: true }, // e.g., 'Middle School', 'High School', 'University'
  currentGrade: { type: String },
  academicGoal: { type: String, required: true },
  subjects: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('User', userSchema);