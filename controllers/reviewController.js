const Review = require('../models/Review');

exports.getAll = async (req, res, next) => {
  try {
    const reviews = await Review.find().populate('projectId', 'title githubUrl');
    res.json({ success: true, data: reviews });
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const review = await Review.create(req.body || {});
    res.status(201).json({ success: true, data: review });
  } catch (err) { next(err); }
};