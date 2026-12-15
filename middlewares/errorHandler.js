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
  if (err.name === 'SequelizeUniqueConstraintError') {
    statusCode = 409;
    message = 'Такое значение уже существует';
  }
  if (err.name === 'SequelizeValidationError') {
    statusCode = 400;
    message = err.errors.map((e) => e.message).join('; ');
  }
   if (err.code === 11000){
        statusCode = 409;
        message = 'Такое значение уже существует'
    }
    
  console.error('Ошибка сервера:', message);
  res.status(statusCode).json({ success: false, error: message });
}

module.exports = errorHandler;