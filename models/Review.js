const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  author: { type: String, required: true, trim: true },
  text: { type: String, required: true },
  rating: { type: Number, min: 1, max: 5, default: 5 }
}, { timestamps: true });

module.exports = mongoose.model('Review', reviewSchema);