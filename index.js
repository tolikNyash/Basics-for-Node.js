require('dotenv').config();
const os = require('os');

const port = process.env.PORT || 5000;
const appName = process.env.APP_NAME;

console.log(`Сервер "${appName}" готов к запуску на порту ${port}`);
console.log(`Версия Node.js: ${process.version}, Платформа: ${os.platform()}`);
console.log(`Автор: ${process.env.AUTHOR_NAME}`);
console.log(`GitHUB:${process.env.GITHUB_URL}`)

//Вывод памяти
const toMB = (b) => (b / 1024 / 1024).toFixed(0);
console.log(`Свободно ОЗУ: ${toMB(os.freemem())}МБ из ${toMB(os.totalmem())} МБ`)