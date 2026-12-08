const {getAllProjects, addProject, deleteProjectById} = require('./services/fileService');

async function run() {
    await addProject({title:'Веб сайт портфолио', stack: ['HTML','CSS','Node.js']});
    const list = await getAllProjects();
    console.log('Список проектов в портфолио;', list);

    const removed = await deleteProjectById(list[list.length  - 1].id);
    console.log('Удален последний проект:', removed)
    console.log('После удаления:', await getAllProjects());
}
run();
