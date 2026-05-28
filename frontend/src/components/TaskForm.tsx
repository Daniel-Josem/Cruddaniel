import { useState, useEffect } from 'react';
import type { Task } from '../types';

interface Props {
  onSubmit: (title: string, description: string) => void;
  onCancel?: () => void;
  editing?: Task | null;
}

export default function TaskForm({ onSubmit, onCancel, editing }: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (editing) {
      setTitle(editing.title);
      setDescription(editing.description);
    } else {
      setTitle('');
      setDescription('');
    }
  }, [editing]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit(title.trim(), description.trim());
    setTitle('');
    setDescription('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        className="input"
        type="text"
        placeholder="Título de la tarea *"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        autoFocus
      />
      <textarea
        className="textarea"
        placeholder="Descripción (opcional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={2}
      />
      <div className="form-actions">
        <button className="btn btn-primary" type="submit">
          {editing ? 'Guardar cambios' : 'Agregar tarea'}
        </button>
        {onCancel && (
          <button className="btn btn-ghost" type="button" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
