'use client';

interface Task {
  _id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;
}

interface TaskListProps {
  tasks: Task[];
  onToggleComplete: (id: string, completed: boolean) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  isLoading?: boolean;
}

export default function TaskList({
  tasks,
  onToggleComplete,
  onDelete,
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

          <button
            onClick={() => onDelete(task._id)}
            disabled={isLoading}
            className="px-3 py-1 bg-red-100 text-red-600 rounded hover:bg-red-200 disabled:bg-gray-200 disabled:text-gray-400 text-sm"
          >
            Eliminar
          </button>
        </div>
      ))}
    </div>
  );
}
