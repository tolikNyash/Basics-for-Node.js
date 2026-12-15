const { Op } = require('sequelize');
const { sequelize, Category, Project, Tag } = require('../models/sequelizeModels');
const AppError = require('../utils/AppError');

exports.createCategory = async (req, res, next) => {
  try {
    const { name } = req.body || {};
    if (!name) throw new AppError('Поле name обязательно', 400);
    const category = await Category.create({ name });
    res.status(201).json({ success: true, data: category });
  } catch (err) { next(err); }
};

exports.getCategories = async (req, res, next) => {
  try {
    const categories = await Category.findAll();
    res.json({ success: true, count: categories.length, data: categories });
  } catch (err) { next(err); }
};

// include = жадная загрузка (JOIN); задание 2: фильтр по бюджету через Op.between
exports.getProjects = async (req, res, next) => {
  try {
    const { minBudget, maxBudget } = req.query;
    const where = {};
    if (minBudget !== undefined || maxBudget !== undefined) {
      const min = Number(minBudget ?? 0);
      const max = Number(maxBudget ?? 999999999);
      if (Number.isNaN(min) || Number.isNaN(max)) throw new AppError('minBudget и maxBudget должны быть числами', 400);
      where.budget = { [Op.between]: [min, max] };
    }
    const projects = await Project.findAll({
      where,
      include: [
        { model: Category, attributes: ['id', 'name'] },
        { model: Tag, attributes: ['id', 'name'], through: { attributes: [] } }
      ],
      order: [['id', 'ASC']]
    });
    res.json({ success: true, count: projects.length, data: projects });
  } catch (err) { next(err); }
};

exports.createProject = async (req, res, next) => {
  try {
    const { title, description, budget, categoryId } = req.body || {};
    if (!title || !categoryId) throw new AppError('Поля title и categoryId обязательны', 400);
    const category = await Category.findByPk(categoryId);
    if (!category) throw new AppError('Категория не найдена', 404);
    const project = await Project.create({ title, description, budget, categoryId });
    res.status(201).json({ success: true, data: project });
  } catch (err) { next(err); }
};

exports.createTag = async (req, res, next) => {
  try {
    const { name } = req.body || {};
    if (!name) throw new AppError('Поле name обязательно', 400);
    const tag = await Tag.create({ name });
    res.status(201).json({ success: true, data: tag });
  } catch (err) { next(err); }
};

exports.addTagToProject = async (req, res, next) => {
  try {
    const project = await Project.findByPk(req.params.id);
    if (!project) throw new AppError('Проект не найден', 404);
    const tag = await Tag.findByPk(req.body?.tagId);
    if (!tag) throw new AppError('Тег не найден', 404);
    await project.addTag(tag);
    res.json({ success: true, message: 'Тег добавлен к проекту' });
  } catch (err) { next(err); }
};

// Задание 3: категория и проект в одной транзакции
exports.createCategoryWithProject = async (req, res, next) => {
  try {
    const { categoryName, title, description, budget } = req.body || {};
    if (!categoryName || !title) throw new AppError('Поля categoryName и title обязательны', 400);
    const result = await sequelize.transaction(async (t) => {
      const category = await Category.create({ name: categoryName }, { transaction: t });
      const project = await Project.create(
        { title, description, budget, categoryId: category.id },
        { transaction: t }
      );
      return { category, project };
    });
    res.status(201).json({ success: true, data: result });
  } catch (err) { next(err); }
};