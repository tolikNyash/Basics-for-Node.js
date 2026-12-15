const fs = require('fs/promises');
const path = require('path');
const filePath = path.join(__dirname, '..', 'data', 'projects.json');

async function readAll() {
  return JSON.parse(await fs.readFile(filePath, 'utf-8'));
}
async function writeAll(items) {
  await fs.writeFile(filePath, JSON.stringify(items, null, 2), 'utf-8');
}

exports.findAll = readAll;

exports.findById = async (id) => (await readAll()).find((p) => p.id === Number(id));

exports.create = async (data) => {
  const items = await readAll();
  const created = { id: Date.now(), ...data };
  items.push(created);
  await writeAll(items);
  return created;
};

exports.update = async (id, data) => {
  const items = await readAll();
  const index = items.findIndex((p) => p.id === Number(id));
  if (index === -1) return null;
  items[index] = { ...items[index], ...data, id: items[index].id };
  await writeAll(items);
  return items[index];
};

exports.remove = async (id) => {
  const items = await readAll();
  const filtered = items.filter((p) => p.id !== Number(id));
  if (filtered.length === items.length) return false;
  await writeAll(filtered);
  return true;
};
//СВЯЗЬ С ПЯТОЙ ЛАБОРОТОРНОЙ