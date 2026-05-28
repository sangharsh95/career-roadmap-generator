const mongoose = require('mongoose');

const RoadmapSchema = new mongoose.Schema({
  targetRole: {
    type: String,
    required: true,
    trim: true,
  },
  currentSkills: {
    type: String,
    required: true,
  },
  experienceLevel: {
    type: String,
    required: true,
  },
  steps: {
    type: [String],
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

module.exports = mongoose.model('Roadmap', RoadmapSchema);
