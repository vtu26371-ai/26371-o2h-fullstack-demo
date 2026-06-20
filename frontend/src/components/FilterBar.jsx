import React from 'react';

const FilterBar = ({ selectedStatus, onStatusChange }) => {
  const statuses = ['All', 'Pending', 'In Progress', 'Completed'];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending':
        return 'border-amber-500 text-amber-600 dark:text-amber-400 bg-amber-50/50 dark:bg-amber-950/20';
      case 'In Progress':
        return 'border-sky-500 text-sky-600 dark:text-sky-400 bg-sky-50/50 dark:bg-sky-950/20';
      case 'Completed':
        return 'border-emerald-500 text-emerald-600 dark:text-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/20';
      default:
        return 'border-indigo-600 text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-950/20';
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {statuses.map((status) => {
        const isSelected = selectedStatus === status;
        return (
          <button
            key={status}
            onClick={() => onStatusChange(status)}
            className={`px-4 py-2 text-sm font-semibold rounded-xl border transition-all ${
              isSelected
                ? `${getStatusColor(status)} shadow-sm border-2`
                : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {status}
          </button>
        );
      })}
    </div>
  );
};

export default FilterBar;
