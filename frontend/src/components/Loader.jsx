import React from 'react';

const Loader = ({ size = 'medium' }) => {
  const sizeClasses = {
    small: 'h-6 w-6 border-2',
    medium: 'h-10 w-10 border-4',
    large: 'h-16 w-16 border-4',
  };

  return (
    <div className="flex justify-center items-center py-12">
      <div
        className={`${sizeClasses[size]} rounded-full border-indigo-200 border-t-indigo-600 dark:border-slate-800 dark:border-t-indigo-400 animate-spin`}
      />
    </div>
  );
};

export default Loader;
