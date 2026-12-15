const ProjectModel = require('../models/projectModel');
const AppError = require('../utils/AppError');

exports.getProjects = async (req, res, next) => {
  try {
    const data = await ProjectModel.findAll();
    res.json({ success: true, count: data.length, data });
  } catch (err) { next(err); }
};

exports.createProject = async (req, res, next) => {
  try {
    if (!req.body.title) throw new AppError('Название проекта обязательно', 400);
    const created = await ProjectModel.create(req.body);
    res.status(201).json({ success: true, data: created });
  } catch (err) { next(err); }
};

exports.updateProject = async (req, res, next) => {
  try {
    const updated = await ProjectModel.update(req.params.id, req.body);
    if (!updated) throw new AppError('Проект не найден', 404);
    res.json({ success: true, data: updated });
  } catch (err) { next(err); }
};

exports.deleteProject = async (req, res, next) => {
  try {
    const ok = await ProjectModel.remove(req.params.id);
    if (!ok) throw new AppError('Проект не найден', 404);
    res.json({ success: true, message: 'Проект удален' });
  } catch (err) { next(err); }
};