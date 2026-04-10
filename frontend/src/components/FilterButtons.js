import React from 'react';

function FilterButtons({ filter, onFilterChange }) {
  return (
    <div className="flex gap-2 mb-6">
      <button
        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
          filter === 'all'
            ? 'bg-blue-600 text-white'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        }`}
        onClick={() => onFilterChange('all')}
      >
        All Tasks
      </button>
      <button
        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
          filter === 'active'
            ? 'bg-blue-600 text-white'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        }`}
        onClick={() => onFilterChange('active')}
      >
        Active
      </button>
      <button
        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
          filter === 'completed'
            ? 'bg-blue-600 text-white'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        }`}
        onClick={() => onFilterChange('completed')}
      >
        Completed
      </button>
    </div>
  );
}

export default FilterButtons;
