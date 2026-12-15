require('dotenv').config();
const { MongoClient } = require('mongodb');

const url = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);

async function connectDB() {
  await client.connect();
  console.log('Успешное подключение к серверу MongoDB');
  return client.db('portfolio_db');
}
module.exports = connectDB;