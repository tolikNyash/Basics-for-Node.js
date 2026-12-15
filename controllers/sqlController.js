const { pool, createSqlProject } = require('../config/mysqlPool');
const AppError = require('../utils/AppError');

exports.getAll = async (req, res, next) => {
  try {
    const { category } = req.query;
    let rows;
    if (category) {
      [rows] = await pool.execute('SELECT * FROM projects WHERE category = ?', [category]);
    } else {
      [rows] = await pool.execute('SELECT * FROM projects');
    }
    res.json({ success: true, count: rows.length, data: rows });
  } catch (err) { next(err); }
};

exports.getOne = async (req, res, next) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM projects WHERE id = ?', [req.params.id]);
    if (rows.length === 0) throw new AppError('Проект не найден', 404);
    res.json({ success: true, data: rows[0] });
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { title, category, repoUrl } = req.body || {};
    if (!title || !category) throw new AppError('Поля title и category обязательны', 400);
    const created = await createSqlProject(title, category, repoUrl || null);
    res.status(201).json({ success: true, data: created });
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const { title, category, repoUrl } = req.body || {};
    if (!title || !category) throw new AppError('Поля title и category обязательны', 400);
    const [result] = await pool.execute(
      'UPDATE projects SET title = ?, category = ?, repo_url = ? WHERE id = ?',
      [title, category, repoUrl || null, req.params.id]
    );
    if (result.affectedRows === 0) throw new AppError('Проект не найден', 404);
    res.json({ success: true, message: 'Проект обновлён' });
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const [result] = await pool.execute('DELETE FROM projects WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) throw new AppError('Проект не найден', 404);
    res.json({ success: true, message: 'Проект удалён' });
  } catch (err) { next(err); }
};

// Задание 2: навыки
exports.addSkill = async (req, res, next) => {
  try {
    const { name, projectId } = req.body || {};
    if (!name || !projectId) throw new AppError('Поля name и projectId обязательны', 400);
    const [result] = await pool.execute('INSERT INTO skills (name, project_id) VALUES (?, ?)', [name, projectId]);
    res.status(201).json({ success: true, data: { id: result.insertId, name, projectId } });
  } catch (err) { next(err); }
};

exports.getProjectsWithSkills = async (req, res, next) => {
  try {
    const [rows] = await pool.execute(
      `SELECT p.id, p.title, p.category, s.name AS skill
       FROM projects p
       LEFT JOIN skills s ON s.project_id = p.id
       ORDER BY p.id`
    );
    res.json({ success: true, data: rows });
  } catch (err) { next(err); }
};