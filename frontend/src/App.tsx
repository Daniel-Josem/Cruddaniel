import { useEffect, useState } from 'react';
import type { Task } from './types';
import * as api from './api';
import TaskForm from './components/TaskForm';
import TaskItem from './components/TaskItem';
import './App.css';

type Tab = 'pending' | 'completed';

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [tab, setTab] = useState<Tab>('pending');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      const data = await api.getTasks();
      setTasks(data);
      setError('');
    } catch {
      setError('No se pudo conectar con el servidor. ¿Está corriendo el backend?');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (title: string, description: string) => {
    const task = await api.createTask(title, description);
    setTasks((prev) => [task, ...prev]);
  };

  const handleUpdate = async (id: number, title: string, description: string) => {
    const updated = await api.updateTask(id, title, description);
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
  };

  const handleToggle = async (id: number) => {
    const updated = await api.toggleTask(id);
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
  };

  const handleDelete = async (id: number) => {
    await api.deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const pending = tasks.filter((t) => !t.completed);
  const completed = tasks.filter((t) => t.completed);
  const visible = tab === 'pending' ? pending : completed;

  return (
    <div className="app">
      <header className="app-header">
        <h1>Mis Tareas</h1>
        <p className="subtitle">
          {pending.length} pendiente{pending.length !== 1 ? 's' : ''} &middot; {completed.length} completada{completed.length !== 1 ? 's' : ''}
        </p>
      </header>

      <main className="app-main">
        <section className="form-section">
          <TaskForm onSubmit={handleCreate} />
        </section>

        {error && <div className="error-banner">{error}</div>}

        <div className="tabs">
          <button
            className={`tab ${tab === 'pending' ? 'active' : ''}`}
            onClick={() => setTab('pending')}
          >
            Pendientes
            <span className="badge">{pending.length}</span>
          </button>
          <button
            className={`tab ${tab === 'completed' ? 'active' : ''}`}
            onClick={() => setTab('completed')}
          >
            Completadas
            <span className="badge">{completed.length}</span>
          </button>
        </div>

        {loading ? (
          <p className="empty-state">Cargando tareas...</p>
        ) : visible.length === 0 ? (
          <p className="empty-state">
            {tab === 'pending' ? 'No hay tareas pendientes. Todo al dia!' : 'Aun no has completado ninguna tarea.'}
          </p>
        ) : (
          <ul className="task-list">
            {visible.map((task) => (
              <li key={task.id}>
                <TaskItem
                  task={task}
                  onToggle={handleToggle}
                  onUpdate={handleUpdate}
                  onDelete={handleDelete}
                />
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
