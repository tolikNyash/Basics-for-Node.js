const express = require('express');
const c = require('../controllers/projectController');
const { verifyToken, requireRole } = require('../middlewares/authMiddleware');
const router = express.Router();

const adminOnly = [verifyToken, requireRole('admin')];

// публично
router.get('/', c.getAll);
router.get('/:id', c.getOne);

// только администратор
router.post('/', adminOnly, c.create);
router.put('/:id', adminOnly, c.update);
router.patch('/:id', adminOnly, c.update);
router.delete('/:id', adminOnly, c.remove);

module.exports = router;