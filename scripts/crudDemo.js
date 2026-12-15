const connectDB = require('../config/mongoClient');

async function demoCRUD() {
  const db = await connectDB();
  const projects = db.collection('projects');

  const res = await projects.insertOne({ title: 'AI Чат-бот', tags: ['Node.js', 'OpenAI'], views: 0 });
  const all = await projects.find({ tags: 'Node.js' }).toArray();
  await projects.updateOne({ _id: res.insertedId }, { $inc: { views: 1 } });
  // await projects.deleteOne({ _id: res.insertedId });

  console.log('Найденные проекты:', all);
  process.exit(0);
}
demoCRUD();