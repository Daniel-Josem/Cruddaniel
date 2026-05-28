const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

// GET all tasks
app.get('/api/tasks', (req, res) => {
  res.json(db.getAll());
});

// POST create task
app.post('/api/tasks', (req, res) => {
  const { title, description = '' } = req.body;
  if (!title?.trim()) return res.status(400).json({ error: 'El título es obligatorio' });
  const task = db.insert(title.trim(), description.trim());
  res.status(201).json(task);
});

// PUT update task
app.put('/api/tasks/:id', (req, res) => {
  const { title, description = '' } = req.body;
  if (!title?.trim()) return res.status(400).json({ error: 'El título es obligatorio' });
  const task = db.update(Number(req.params.id), title.trim(), description.trim());
  if (!task) return res.status(404).json({ error: 'Tarea no encontrada' });
  res.json(task);
});

// PATCH toggle completed
app.patch('/api/tasks/:id/toggle', (req, res) => {
  const task = db.toggle(Number(req.params.id));
  if (!task) return res.status(404).json({ error: 'Tarea no encontrada' });
  res.json(task);
});

// DELETE task
app.delete('/api/tasks/:id', (req, res) => {
  const deleted = db.remove(Number(req.params.id));
  if (!deleted) return res.status(404).json({ error: 'Tarea no encontrada' });
  res.status(204).send();
});

app.listen(3001, () => console.log('API corriendo en http://localhost:3001'));
