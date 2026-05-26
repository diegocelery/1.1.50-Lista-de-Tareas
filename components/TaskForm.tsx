'use client';

import { FormEvent, useState, useEffect } from 'react';

interface Task {
  _id: string;
  title: string;
  description?: string;
  dueDate?: string;
}

interface TaskFormProps {
  onSubmit: (title: string, description: string, dueDate?: string) => Promise<void>;
  isLoading?: boolean;
  taskToEdit?: Task | null;
  onCancel?: () => void;
}

export default function TaskForm({ onSubmit, isLoading, taskToEdit, onCancel }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDescription(taskToEdit.description || '');
      setDueDate(taskToEdit.dueDate ? taskToEdit.dueDate.split('T')[0] : '');
    } else {
      setTitle('');
      setDescription('');
      setDueDate('');
    }
  }, [taskToEdit]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim()) return;

    let isoDate: string | undefined;
    if (dueDate) {
      const [year, month, day] = dueDate.split('-');
      isoDate = new Date(Date.UTC(parseInt(year), parseInt(month) - 1, parseInt(day))).toISOString();
    }

    await onSubmit(title, description, isoDate);
    setTitle('');
    setDescription('');
    setDueDate('');
  };

  const handleCancel = () => {
    setTitle('');
    setDescription('');
    setDueDate('');
    onCancel?.();
  };

  return (
    <form onSubmit={handleSubmit} className={`flex gap-2 mb-6 ${taskToEdit ? 'bg-yellow-50 p-4 rounded-lg border border-yellow-200' : ''}`}>
      <div className="flex-1 flex flex-col gap-2">
        <input
          type="text"
          placeholder="Título de la tarea..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={isLoading}
        />
        <input
          type="text"
          placeholder="Descripción (opcional)..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={isLoading}
        />
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={isLoading}
        />
      </div>
      <div className="flex gap-2 flex-col h-fit self-start">
        <button
          type="submit"
          disabled={isLoading || !title.trim()}
          className="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-gray-400"
        >
          {isLoading ? (taskToEdit ? 'Actualizando...' : 'Agregando...') : (taskToEdit ? 'Actualizar' : 'Agregar')}
        </button>
        {taskToEdit && (
          <button
            type="button"
            onClick={handleCancel}
            disabled={isLoading}
            className="px-6 py-2 bg-gray-400 text-white rounded-md hover:bg-gray-500 disabled:bg-gray-300"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
