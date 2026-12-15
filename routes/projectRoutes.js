const express = require('express');
const c = require('../controllers/projectController');
const router = express.Router();

router.route('/').get(c.getProjects).post(c.createProject);
router.route('/:id').put(c.updateProject).delete(c.deleteProject);

module.exports = router;