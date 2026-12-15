const connectDB = require('../config/mongoClient');

async function searchByTag() {
  const tag = process.argv[2] || 'Node.js';
  const db = await connectDB();

  const list = await db.collection('projects')
    .find({ tags: tag })
    .sort({ views: -1 })
    .toArray();

  console.log(`Проекты с тегом "${tag}":`, list);
  process.exit(0);
}
searchByTag();