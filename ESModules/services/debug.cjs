const fs = require('fs/promises');
const path = require('path');
const filePath = path.join(__dirname, '..', 'data', 'projects.json');

async function printProjects(){
    const raw = await fs.readFile(filePath, 'utf-8');
    console.log(raw);
}
printProjects();