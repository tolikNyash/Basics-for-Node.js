import {getAllProjects, addProject, deleteProjectById} from './services/fileService.js';

await addProject({title: 'ESM проект', stack:['Node.js']});
const list = await getAllProjects();
console.log(list);
console.log('Удалён:', await deleteProjectById(list[list.length -1]. id));