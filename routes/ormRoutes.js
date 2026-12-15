const express = require('express');
const c = require('../controllers/ormController');
const router = express.Router();

router.route('/categories').get(c.getCategories).post(c.createCategory);
router.route('/projects').get(c.getProjects).post(c.createProject);
router.post('/tags', c.createTag);
router.post('/projects/:id/tags', c.addTagToProject);
router.post('/category-with-project', c.createCategoryWithProject);

module.exports = router;