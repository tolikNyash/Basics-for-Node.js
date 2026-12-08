const express = require('express');
const router = express.Router();

router.get('/skills', (req, res)=>{
    const {category} = req.query;//Параметр строки запроса ?category=backend
    res.json({filter:category || 'all', 'skills':['Node.js','Express','SQL']});
});
router.get('/projects/:id', (req, res)=>{
    const projectId = req.params.id; //Параметр  пути/projects/5
    res.json({ id:projectId, name:'Учебный проект'});
});
router.get('/about', (req, res)=>{
    res.json({
        fullName: 'Байкенова Томирис Азаматовна',
        specialization: 'Студент',
        contacts: {
            email:'diamondtears646@gmail.com',
            github: 'https://github.com/tolikNyash'
        } 
    });
});
module.exports = router;