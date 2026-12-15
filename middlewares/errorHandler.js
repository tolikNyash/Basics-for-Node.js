function errorHandler(err, req, res, next) {
  console.error('Ошибка сервера:', err.message);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({ success: false, error: err.message || 'Внутренняя ошибка сервера' });
}
module.exports = errorHandler;