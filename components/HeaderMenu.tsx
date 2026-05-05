'use client';

interface HeaderMenuProps {
  totalTasks: number;
  completedTasks: number;
  onClearCompleted: () => Promise<void>;
  isLoading?: boolean;
}

export default function HeaderMenu({
  totalTasks,
  completedTasks,
  onClearCompleted,
  isLoading,
}: HeaderMenuProps) {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Mi Lista de Tareas</h1>

        <div className="flex items-center gap-6">
          <div className="text-sm text-gray-600">
            <span className="font-semibold">{completedTasks}</span> de{' '}
            <span className="font-semibold">{totalTasks}</span> completadas
          </div>

          <button
            onClick={onClearCompleted}
            disabled={completedTasks === 0 || isLoading}
            className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 disabled:bg-gray-400 text-sm"
          >
            {isLoading ? 'Eliminando...' : 'Limpiar completadas'}
          </button>
        </div>
      </div>
    </header>
  );
}
