const connectDB = require('../config/mongoClient');
(async () => {
  const db = await connectDB();
  const r = await db.collection('skills').insertMany([
    { name: 'JavaScript', level: 'advanced' },
    { name: 'Node.js', level: 'intermediate' },
    { name: 'Express', level: 'intermediate' },
    { name: 'MongoDB', level: 'beginner' },
    { name: 'SQL', level: 'intermediate' }
  ]);
  console.log('Добавлено навыков:', r.insertedCount);
  process.exit(0);
})();