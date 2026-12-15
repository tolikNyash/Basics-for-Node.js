require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const requestLogger = require('./middlewares/logger');
const errorHandler = require('./middlewares/errorHandler');
const portfolioRoutes = require('./routes/portfolioRoutes');
const projectRoutes = require('./routes/projectRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const pageRoutes = require('./routes/pageRoutes');
const sqlRoutes = require('./routes/sqlRoutes');
const ormRoutes = require('./routes/ormRoutes');
const { sequelize } = require('./models/sequelizeModels');
const authRoutes = require('./routes/authRoutes')

const app = express();
const port = process.env.PORT || 3000;

app.set('view engine', 'ejs');

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(requestLogger);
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
  .then( async () => {
    console.log('MongoDB подключена');
    await sequelize.sync({alter: true});
    console.log('Sequlize: таблицы синхронизированы');
    app.listen(port, () => console.log(`Сервер запущен: http://localhost:${port}`));
  })
  .catch((err) => {
    console.error('Ошибка подключения к MongoDB:', err.message);
    process.exit(1);
  });