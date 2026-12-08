require('dotenv').config();
const os = require('os');

const port = process.env.PORT || 5000;
const appName = process.env.APP_NAME;

console.log(`Сервер "${appName}" готов к запуску на порту ${port}`);
console.log(`Версия Node.js: ${process.version}, Платформа: ${os.platform()}`);