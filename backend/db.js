const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'tasks.json');

const read = () => {
  if (!fs.existsSync(DB_PATH)) return { tasks: [], nextId: 1 };
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
};

const write = (data) => fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));

const getAll = () => read().tasks;

const getById = (id) => read().tasks.find((t) => t.id === id);

const insert = (title, description) => {
  const data = read();
  const task = {
    id: data.nextId,
    title,
    description,
    completed: false,
    created_at: new Date().toISOString(),
  };
  data.tasks.unshift(task);
  data.nextId += 1;
  write(data);
  return task;
};

const update = (id, title, description) => {
  const data = read();
  const idx = data.tasks.findIndex((t) => t.id === id);
  if (idx === -1) return null;
  data.tasks[idx] = { ...data.tasks[idx], title, description };
  write(data);
  return data.tasks[idx];
};

const toggle = (id) => {
  const data = read();
  const idx = data.tasks.findIndex((t) => t.id === id);
  if (idx === -1) return null;
  data.tasks[idx] = { ...data.tasks[idx], completed: !data.tasks[idx].completed };
  write(data);
  return data.tasks[idx];
};

const remove = (id) => {
  const data = read();
  const len = data.tasks.length;
  data.tasks = data.tasks.filter((t) => t.id !== id);
  if (data.tasks.length === len) return false;
  write(data);
  return true;
};

module.exports = { getAll, getById, insert, update, toggle, remove };
