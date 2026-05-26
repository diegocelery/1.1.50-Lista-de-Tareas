'use client';

const formatDueDate = (dateString: string) => {
  const date = new Date(dateString);
  return new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()).toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

const isOverdue = (dateString: string, completed: boolean) => {
  if (completed) return false;
  const dueDate = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return dueDate < today;
};

interface Task {
  _id: string;
  title: string;
  description?: string;
  dueDate?: string;
  completed: boolean;
  createdAt: string;
}

interface TaskListProps {
  tasks: Task[];
  onToggleComplete: (id: string, completed: boolean) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onEdit: (task: Task) => void;
  isLoading?: boolean;
}

export default function TaskList({
  tasks,
  onToggleComplete,
  onDelete,
  onEdit,
  isLoading,
}: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="text-lg">No hay tareas para mostrar</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <div
          key={task._id}
          className={`p-4 border rounded-lg flex items-start gap-3 transition-colors ${
            task.completed
              ? 'bg-gray-50 border-gray-200'
              : 'bg-white border-gray-300 hover:border-gray-400'
          }`}
        >
          <input
            type="checkbox"
            checked={task.completed}
            onChange={(e) => onToggleComplete(task._id, e.target.checked)}
            disabled={isLoading}
            className="mt-1 w-5 h-5 cursor-pointer"
          />

          <div className="flex-1">
            <h3
              className={`font-medium ${
                task.completed
                  ? 'line-through text-gray-400'
                  : 'text-gray-800'
              }`}
            >
              {task.title}
            </h3>
            {task.description && (
              <p className={`text-sm ${task.completed ? 'text-gray-400' : 'text-gray-600'}`}>
                {task.description}
              </p>
            )}
            {task.dueDate && (
              <p className={`text-sm font-medium mt-2 ${
                task.completed
                  ? 'text-gray-400'
                  : isOverdue(task.dueDate, task.completed)
                  ? 'text-red-600'
                  : 'text-blue-600'
              }`}>
                📅 Vencimiento: {formatDueDate(task.dueDate)}
              </p>
            )}
            <p className="text-xs text-gray-400 mt-1">
              {new Date(task.createdAt).toLocaleDateString('es-ES', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => onEdit(task)}
              disabled={isLoading}
              className="px-3 py-1 bg-blue-100 text-blue-600 rounded hover:bg-blue-200 disabled:bg-gray-200 disabled:text-gray-400 text-sm"
            >
              Editar
            </button>
            <button
              onClick={() => onDelete(task._id)}
              disabled={isLoading}
              className="px-3 py-1 bg-red-100 text-red-600 rounded hover:bg-red-200 disabled:bg-gray-200 disabled:text-gray-400 text-sm"
            >
              Eliminar
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
