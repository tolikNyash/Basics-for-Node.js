const express = require('express');
const requestLogger = require('./middlewares/logger');
const portfolioRoutes = require('./routes/portfolioRoutes');
const projectsRouter = require('./routes/projectRoutes')
const app = express();

app.use(express.json());
app.use(requestLogger);
app.use('/api/portfolio', portfolioRoutes);
app.use('/api/projects', projectsRouter);

//Задание 2. 404 в самом конце
app.use((req, res) => {
    res.status(404). json({error:'Маршрут не найден'});
const errorHandler = require('./middlewares/errorHandler');
app.use(errorHandler);
});

app.listen(3000, () => console.log('Сервер запущен: http://localhost:3000'))