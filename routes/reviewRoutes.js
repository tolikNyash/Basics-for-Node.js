const express = require('express');
const c = require('../controllers/reviewController');
const router = express.Router();

router.route('/').get(c.getAll).post(c.create);

module.exports = router;