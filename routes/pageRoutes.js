const express = require('express');
const upload = require('../middlewares/upload');
const router = express.Router();

const projects = [
  { title: 'Интернет-магазин', description: 'Node.js + Express', image: 'https://placehold.co/600x300?text=Project' }
];

router.get('/portfolio', (req, res) => res.render('portfolio', { projects, error: null }));

router.post('/portfolio/add', upload.single('screenshot'), (req, res) => {
  const { title, description } = req.body;
  if (!title || !req.file) {
    return res.status(400).render('portfolio', { projects, error: 'Укажите название и выберите изображение' });
  }
  projects.push({ title, description: description || '', image: '/uploads/' + req.file.filename });
  res.redirect('/portfolio');
});

module.exports = router;