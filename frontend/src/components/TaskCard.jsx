import React from 'react';
import { Calendar, CheckCircle2, Trash2, Clock, Play } from 'lucide-react';

const TaskCard = ({ task, onComplete, onDelete, onStatusChange }) => {
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Pending':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 dark:bg-amber-950/30 dark:text-amber-300 border border-amber-200 dark:border-amber-900/50">
            <Clock className="h-3.5 w-3.5" />
            Pending
          </span>
        );
      case 'In Progress':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-50 text-sky-800 dark:bg-sky-950/30 dark:text-sky-300 border border-sky-200 dark:border-sky-900/50">
            <Play className="h-3.5 w-3.5" />
            In Progress
          </span>
        );
      case 'Completed':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900/50">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Completed
          </span>
        );
      default:
        return null;
    }
  };

  const formattedDate = new Date(task.created_at).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200 group">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <h4 className="text-base font-bold text-slate-800 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-150 line-clamp-1">
          {task.title}
        </h4>
        <div>{getStatusBadge(task.status)}</div>
      </div>

      {/* Description */}
      <p className="text-sm text-slate-600 dark:text-slate-400 mt-3 flex-grow line-clamp-3 leading-relaxed">
        {task.description}
      </p>

      {/* Footer Info */}
      <div className="flex items-center gap-2 text-xs font-medium text-slate-400 dark:text-slate-500 mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80">
        <Calendar className="h-3.5 w-3.5" />
        <span>{formattedDate}</span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 mt-4 pt-2">
        {task.status !== 'Completed' ? (
          <button
            onClick={() => onComplete(task.id)}
            className="flex-grow flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 rounded-xl transition-all shadow-sm shadow-indigo-150 dark:shadow-none"
          >
            <CheckCircle2 className="h-4 w-4" />
            Complete
          </button>
        ) : (
          <span className="flex-grow text-center text-xs font-semibold py-2 text-emerald-600 dark:text-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/15 rounded-xl border border-emerald-100 dark:border-emerald-900/30">
            Task Finished
          </span>
        )}

        {/* Status transitions if not completed */}
        {task.status === 'Pending' && onStatusChange && (
          <button
            onClick={() => onStatusChange(task.id, 'In Progress')}
            className="px-3 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 rounded-xl transition-all"
            title="Start progress"
          >
            Start
          </button>
        )}

        <button
          onClick={() => onDelete(task.id)}
          className="p-2 text-rose-600 hover:text-white dark:text-rose-400 hover:bg-rose-600 dark:hover:bg-rose-500 rounded-xl border border-rose-200 dark:border-rose-900/50 transition-all hover:shadow-sm"
          title="Delete Task"
        >
          <Trash2 className="h-4.5 w-4.5" />
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
