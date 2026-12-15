const express = require('express');
const c = require('../controllers/projectController');
const router = express.Router();

router.route('/').get(c.getAll).post(c.create);
router.route('/:id').get(c.getOne).put(c.update).patch(c.update).delete(c.remove);

module.exports = router;