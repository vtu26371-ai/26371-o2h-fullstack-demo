import React from 'react';
import { Inbox } from 'lucide-react';

const EmptyState = ({ message = 'No tasks found.', description = 'Try adjusting your filters or search terms.' }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-800 rounded-2xl shadow-sm transition-all py-16">
      <div className="p-4 bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 rounded-full mb-4">
        <Inbox className="h-8 w-8" />
      </div>
      <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">
        {message}
      </h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-sm">
        {description}
      </p>
    </div>
  );
};

export default EmptyState;
