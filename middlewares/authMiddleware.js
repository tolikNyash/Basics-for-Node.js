const jwt = require('jsonwebtoken');
const AppError = require('../utils/AppError');

function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization; // формат: "Bearer <token>"
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(new AppError('Токен авторизации отсутствует', 401));
  }
  const token = authHeader.split(' ')[1];   // берём только сам токен, без "Bearer "
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET); // { id, role, iat, exp }
    next();
  } catch (err) {
    return next(new AppError('Недействительный или истекший токен', 403));
  }
}

function requireRole(role) {
  return (req, res, next) => {
    if (!req.user) return next(new AppError('Требуется авторизация', 401));
    if (req.user.role !== role) {
      return next(new AppError('Недостаточно прав доступа', 403));
    }
    next();
  };
}

module.exports = { verifyToken, requireRole };