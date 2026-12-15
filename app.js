require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const { rateLimit } = require('express-rate-limit');
const mongoSanitize = require('express-mongo-sanitize');

const requestLogger = require('./middlewares/logger');
const errorHandler = require('./middlewares/errorHandler');
const portfolioRoutes = require('./routes/portfolioRoutes');
const projectRoutes = require('./routes/projectRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const pageRoutes = require('./routes/pageRoutes');
const sqlRoutes = require('./routes/sqlRoutes');
const ormRoutes = require('./routes/ormRoutes');
const authRoutes = require('./routes/authRoutes');
const { sequelize } = require('./models/sequelizeModels');

const app = express();
const port = process.env.PORT || 3000;

app.set('view engine', 'ejs');

// 1. Защитные заголовки (Tailwind CDN из ваших EJS-страниц разрешён явно)
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      ...helmet.contentSecurityPolicy.getDefaultDirectives(),
      'script-src': ["'self'", "'unsafe-inline'", 'https://cdn.tailwindcss.com'],
      'upgrade-insecure-requests': null
    }
  }
}));

// 2. CORS
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// 3. Разбор тела запроса (один раз, с лимитом размера)
app.use(express.urlencoded({ extended: true }));
app.use(express.json({ limit: '10kb' }));

// 4. Защита от NoSQL-инъекций (в Express 5 вызываем sanitize вручную)
app.use((req, res, next) => {
  if (req.body) mongoSanitize.sanitize(req.body);
  if (req.params) mongoSanitize.sanitize(req.params);
  next();
});

// 5. Ограничение частоты запросов
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  message: { success: false, error: 'Слишком много запросов с вашего IP, попробуйте позже' }
});
app.use('/api/', apiLimiter);

const loginLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: 5,
  skipSuccessfulRequests: true,
  message: { success: false, error: 'Превышено число попыток входа. Повторите через 10 минут.' }
});
app.use('/api/auth/login', loginLimiter);

app.use(express.static('public'));
app.use(requestLogger);

// Маршруты
app.use('/api/sql', sqlRoutes);
app.use('/api/orm', ormRoutes);
app.use('/api/auth', authRoutes);
app.use('/', pageRoutes);
app.use('/api/portfolio', portfolioRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/reviews', reviewRoutes);

// 404 строго после всех маршрутов
app.use((req, res) => {
  res.status(404).json({ error: 'Маршрут не найден' });
});

// обработчик ошибок самый последний
app.use(errorHandler);

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('MongoDB подключена');
    await sequelize.sync({ alter: true });
    console.log('Sequelize: таблицы синхронизированы');
    app.listen(port, () => console.log(`Сервер запущен: http://localhost:${port}`));
  })
  .catch((err) => {
    console.error('Ошибка запуска:', err.message);
    process.exit(1);
  });