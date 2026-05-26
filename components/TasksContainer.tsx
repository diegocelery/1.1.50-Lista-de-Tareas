'use client';

import { useEffect, useState } from 'react';
import HeaderMenu from './HeaderMenu';
import Sidebar from './Sidebar';
import TaskForm from './TaskForm';
import TaskList from './TaskList';

interface Task {
  _id: string;
  title: string;
  description?: string;
  dueDate?: string;
  completed: boolean;
  createdAt: string;
}

type FilterType = 'all' | 'pending' | 'completed' | 'overdue';

export default function TasksContainer() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/tasks');
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setIsLoading(false);
      setIsInitialLoad(false);
    }
  };

  const addTask = async (title: string, description: string, dueDate?: string) => {
    try {
      setIsLoading(true);

      const payload: any = { title, description };
      if (dueDate) payload.dueDate = dueDate;

      if (taskToEdit) {
        const response = await fetch(`/api/tasks/${taskToEdit._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (response.ok) {
          const updatedTask = await response.json();
          setTasks(tasks.map((t) => (t._id === taskToEdit._id ? updatedTask : t)));
          setTaskToEdit(null);
        }
      } else {
        const response = await fetch('/api/tasks', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (response.ok) {
          const newTask = await response.json();
          setTasks([newTask, ...tasks]);
        }
      }
    } catch (error) {
      console.error('Error adding task:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleComplete = async (id: string, completed: boolean) => {
    try {
      setIsLoading(true);
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed }),
      });

      if (response.ok) {
        const updatedTask = await response.json();
        setTasks(tasks.map((t) => (t._id === id ? updatedTask : t)));
      }
    } catch (error) {
      console.error('Error toggling task:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const deleteTask = async (id: string) => {
    try {
      setIsLoading(true);
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setTasks(tasks.filter((t) => t._id !== id));
        if (taskToEdit?._id === id) setTaskToEdit(null);
      }
    } catch (error) {
      console.error('Error deleting task:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const editTask = (task: Task) => {
    setTaskToEdit(task);
  };

  const cancelEdit = () => {
    setTaskToEdit(null);
  };

  const clearCompleted = async () => {
    try {
      setIsLoading(true);
      const completedTasks = tasks.filter((t) => t.completed);

      for (const task of completedTasks) {
        await fetch(`/api/tasks/${task._id}`, { method: 'DELETE' });
      }

      setTasks(tasks.filter((t) => !t.completed));
    } catch (error) {
      console.error('Error clearing completed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const isOverdue = (task: Task) => {
    if (task.completed || !task.dueDate) return false;
    const dueDate = new Date(task.dueDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return dueDate < today;
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'pending') return !task.completed;
    if (filter === 'completed') return task.completed;
    if (filter === 'overdue') return isOverdue(task);
    return true;
  });

  const pendingCount = tasks.filter((t) => !t.completed).length;
  const completedCount = tasks.filter((t) => t.completed).length;
  const overdueCount = tasks.filter((t) => isOverdue(t)).length;

  if (isInitialLoad) {
    return (
      <div className="flex h-screen bg-gray-100">
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Cargando tareas...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <HeaderMenu
        totalTasks={tasks.length}
        completedTasks={completedCount}
        onClearCompleted={clearCompleted}
        isLoading={isLoading}
      />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          activeFilter={filter}
          onFilterChange={setFilter}
          pendingCount={pendingCount}
          completedCount={completedCount}
          overdueCount={overdueCount}
        />

        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-4xl mx-auto">
            <TaskForm
              onSubmit={addTask}
              isLoading={isLoading}
              taskToEdit={taskToEdit}
              onCancel={cancelEdit}
            />
            <TaskList
              tasks={filteredTasks}
              onToggleComplete={toggleComplete}
              onDelete={deleteTask}
              onEdit={editTask}
              isLoading={isLoading}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
