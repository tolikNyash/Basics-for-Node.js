const express = require('express');
const c = require('../controllers/authController');
const router = express.Router();
const { verifyToken } = require('../middlewares/authMiddleware');

router.post('/register', c.register);
router.post('/login', c.login);
router.get('/me', verifyToken, c.me);
module.exports = router;