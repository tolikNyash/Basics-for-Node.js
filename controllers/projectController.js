const Project = require('../models/Project');
const AppError = require('../utils/AppError');

exports.getAll = async (req, res, next) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json({ success: true, count: projects.length, data: projects });
  } catch (err) { next(err); }
};

exports.getOne = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) throw new AppError('Проект не найден', 404);
    res.json({ success: true, data: project });
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const project = await Project.create(req.body || {});
    res.status(201).json({ success: true, data: project });
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const updated = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updated) throw new AppError('Проект не найден', 404);
    res.json({ success: true, data: updated });
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted) throw new AppError('Проект не найден', 404);
    res.json({ success: true, message: 'Проект удален' });
  } catch (err) { next(err); }
};