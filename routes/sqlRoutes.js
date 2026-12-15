const express = require('express');
const c = require('../controllers/sqlController');
const router = express.Router();

router.get('/projects-with-skills', c.getProjectsWithSkills);
router.post('/skills', c.addSkill);
router.route('/projects').get(c.getAll).post(c.create);
router.route('/projects/:id').get(c.getOne).put(c.update).delete(c.remove);

module.exports = router;