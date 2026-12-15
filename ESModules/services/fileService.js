import fs from 'fs/promises';
import path from 'path';
import {fileURLToPath} from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const filePath = path.join(__dirname, '..', 'data', 'projects.json');

export async function getAllProjects() {
  return JSON.parse(await fs.readFile(filePath, 'utf-8'))
}

export async function addProject(newProject){
  const projects = await getAllProjects();
  projects.push({id: Date.now(), ...newProject });
  await fs.writeFile(filePath, JSON.stringify(projects, null, 2), 'utf-8');
  return projects;
}

export async function deleteProjectById(id){
  const projects = await getAllProjects();
  const filtered = projects.filter((p) => p.id !== Number(id));
  if (filtered.length === projects.length) return false;
  await fs.writeFile(filePath, JSON.stringify(filtered, null, 2), 'utf-8');
  return true;
}
