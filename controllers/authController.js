const bcrypt = require('bcrypt');
const User = require('../models/User');
const AppError = require('../utils/AppError');

// Задание 1: минимум 8 символов, буквы и цифры
function validatePassword(password) {
  if (typeof password !== 'string' || password.length < 8) return 'Пароль должен содержать минимум 8 символов';
  if (!/[A-Za-zА-Яа-я]/.test(password)) return 'Пароль должен содержать буквы';
  if (!/\d/.test(password)) return 'Пароль должен содержать цифры';
  return null;
}

exports.register = async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) throw new AppError('Поля email и password обязательны', 400);

    const passwordError = validatePassword(password);
    if (passwordError) throw new AppError(passwordError, 400);

    const existing = await User.findOne({ email });
    if (existing) throw new AppError('Email уже зарегистрирован', 409);

    const passwordHash = await bcrypt.hash(password, 10);
    // роль из тела запроса НЕ принимаем: иначе любой зарегистрируется админом
    const user = await User.create({ email, passwordHash });

    // Задание 2: хеш в ответ не отправляем, поля перечисляем вручную
    res.status(201).json({
      success: true,
      data: { id: user._id, email: user.email, role: user.role }
    });
  } catch (err) { next(err); }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) throw new AppError('Поля email и password обязательны', 400);

    // select: false скрывает хеш, для проверки пароля запрашиваем его явно
    const user = await User.findOne({ email }).select('+passwordHash');
    if (!user) throw new AppError('Неверный email или пароль', 401);

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) throw new AppError('Неверный email или пароль', 401);

    res.json({
      success: true,
      message: 'Аутентификация успешна',
      data: { id: user._id, email: user.email, role: user.role }
    });
  } catch (err) { next(err); }
};