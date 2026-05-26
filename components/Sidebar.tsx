'use client';

type FilterType = 'all' | 'pending' | 'completed' | 'overdue';

interface SidebarProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  pendingCount: number;
  completedCount: number;
  overdueCount: number;
}

export default function Sidebar({
  activeFilter,
  onFilterChange,
  pendingCount,
  completedCount,
  overdueCount,
}: SidebarProps) {
  const filters: { type: FilterType; label: string; count: number; color?: string }[] = [
    { type: 'all', label: 'Todas', count: pendingCount + completedCount },
    { type: 'pending', label: 'Pendientes', count: pendingCount },
    { type: 'overdue', label: 'Vencidas', count: overdueCount, color: 'text-red-600' },
    { type: 'completed', label: 'Completadas', count: completedCount },
  ];

  return (
    <aside className="w-64 bg-gray-50 border-r border-gray-200 min-h-screen p-6">
      <div className="space-y-2">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Filtros</h2>

        {filters.map((filter) => (
          <button
            key={filter.type}
            onClick={() => onFilterChange(filter.type)}
            className={`w-full text-left px-4 py-3 rounded-md flex justify-between items-center transition-colors ${
              activeFilter === filter.type
                ? filter.color === 'text-red-600'
                  ? 'bg-red-500 text-white'
                  : 'bg-blue-500 text-white'
                : `hover:bg-gray-200 text-gray-700 ${filter.color || ''}`
            }`}
          >
            <span>{filter.label}</span>
            <span className={`text-sm font-medium ${activeFilter === filter.type ? '' : filter.color || ''}`}>
              {filter.count}
            </span>
          </button>
        ))}
      </div>
    </aside>
  );
}
