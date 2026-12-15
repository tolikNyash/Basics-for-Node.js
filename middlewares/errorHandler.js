function errorHandler(err, req, res, next) {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Внутренняя ошибка сервера';

  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors).map((e) => e.message).join('; ');
  }
  if (err.name === 'CastError') {
    statusCode = 400;
    message = `Некорректное значение поля ${err.path}`;
  }
  console.error('Ошибка сервера:', message);
  res.status(statusCode).json({ success: false, error: message });
}
module.exports = errorHandler;