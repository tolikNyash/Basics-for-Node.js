const express = require('express');
const requestLogger = require('./middlewares/logger');
const portfolioRoutes = require('./routes/portfolioRoutes');

const app = express();

app.use(express.json());
app.use(requestLogger);
app.use('/api/portfolio', portfolioRoutes);

//Задание 2. 404 в самом конце
app.use((req, res) => {
    res.status(404). json({error:'Маршрут не найден'});
});
app.listen(3000, () => console.log('Сервер запущен: https://localhost:3000'))