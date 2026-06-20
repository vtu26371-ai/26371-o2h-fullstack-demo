import React from 'react';

const StatsCard = ({ label, count, icon: Icon, color = 'indigo' }) => {
  const colorMaps = {
    indigo: {
      bg: 'bg-indigo-50 dark:bg-indigo-950/20',
      text: 'text-indigo-600 dark:text-indigo-400',
      border: 'border-indigo-100 dark:border-indigo-900/50',
      badge: 'bg-indigo-100 dark:bg-indigo-900/50 text-indigo-800 dark:text-indigo-300'
    },
    yellow: {
      bg: 'bg-amber-50 dark:bg-amber-950/20',
      text: 'text-amber-600 dark:text-amber-400',
      border: 'border-amber-100 dark:border-amber-900/50',
      badge: 'bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300'
    },
    blue: {
      bg: 'bg-sky-50 dark:bg-sky-950/20',
      text: 'text-sky-600 dark:text-sky-400',
      border: 'border-sky-100 dark:border-sky-900/50',
      badge: 'bg-sky-100 dark:bg-sky-900/50 text-sky-800 dark:text-sky-300'
    },
    green: {
      bg: 'bg-emerald-50 dark:bg-emerald-950/20',
      text: 'text-emerald-600 dark:text-emerald-400',
      border: 'border-emerald-100 dark:border-emerald-900/50',
      badge: 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300'
    }
  };

  const currentColors = colorMaps[color] || colorMaps.indigo;

  return (
    <div className={`flex items-center justify-between p-6 bg-white dark:bg-slate-900 border ${currentColors.border} rounded-2xl shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md`}>
      <div className="flex flex-col">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          {label}
        </span>
        <span className="text-3xl font-extrabold text-slate-800 dark:text-slate-100 mt-2">
          {count}
        </span>
      </div>
      <div className={`p-4 rounded-xl ${currentColors.bg} ${currentColors.text}`}>
        <Icon className="h-6 w-6" />
      </div>
    </div>
  );
};

export default StatsCard;
