const express = require('express');
const axios = require('axios');
const router = express.Router();

let projects = [{ id: 1, title: 'Интернет-магазин', tech: 'Node.js' }];

router.get('/', (req, res) => res.status(200).json(projects));

router.post('/', (req, res) => {
  const { title, tech } = req.body;
  if (!title) return res.status(400).json({ error: 'Поле title обязательно' });
  const created = { id: Date.now(), title, tech };
  projects.push(created);
  res.status(201).json(created);
});

// Задание 1: обновление названия и стека
router.put('/:id', (req, res) => {
  const project = projects.find((p) => p.id === Number(req.params.id));
  if (!project) return res.status(404).json({ error: 'Проект не найден' });
  const { title, tech } = req.body;
  if (title !== undefined) project.title = title;
  if (tech !== undefined) project.tech = tech;
  res.status(200).json(project);
});

router.delete('/:id', (req, res) => {
  const index = projects.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Проект не найден' });
  projects.splice(index, 1);
  res.status(200).json({ message: 'Проект удален' });
});

// Задание 3: 5 последних обновлённых репозиториев
router.get('/github/:username', async (req, res) => {
  try {
    const { username } = req.params;
    const response = await axios.get(`https://api.github.com/users/${username}/repos`, {
      params: { sort: 'updated', per_page: 5 }
    });
    const repos = response.data.map((repo) => ({
      name: repo.name,
      url: repo.html_url,
      language: repo.language,
      stars: repo.stargazers_count
    }));
    res.json(repos);
  } catch (error) {
    res.status(502).json({ error: 'Ошибка при обращении к GitHub API' });
  }
});

module.exports = router;