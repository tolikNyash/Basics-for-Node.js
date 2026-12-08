// services/fileService.js
const fs = require('fs/promises');
const path = require('path');

const filePath = path.join(__dirname, '..', 'data', 'projects.json');
const logPath = path.join(__dirname, '..', 'logs.txt');

async function log(message) {
  await fs.appendFile(logPath, `[${new Date().toISOString()}] ${message}\n`, 'utf-8');
}

async function getAllProjects() {
  const data = await fs.readFile(filePath, 'utf-8');
  return JSON.parse(data);
}

async function addProject(newProject) {
    const projects = await getAllProjects();
    projects.push({ id: Date.now(), ...newProject });
    await fs.writeFile(filePath, JSON.stringify(projects, null, 2), 'utf-8');
    await log('ADD project' + newProject.title);
    return projects;
}
async function deleteProjectById(id) {
    const projects = await getAllProjects();
    const filtered = projects.filter ((p)=> p.id !== Number (id));
    if (filtered.length === projects.length) return false;
    await fs.writeFile(filePath, JSON.stringify(filtered, null, 2), 'utf-8');
    await log('DELETE project id =' + id);
    return true;
}
module.exports = { getAllProjects, addProject, deleteProjectById };
