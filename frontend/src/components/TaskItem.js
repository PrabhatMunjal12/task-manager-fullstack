import React, { useState } from 'react';

function TaskItem({ task, onToggleComplete, onDeleteTask, onEditTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleSaveEdit = async () => {
    if (editedTitle.trim() && editedTitle !== task.title) {
      await onEditTask(task._id, editedTitle);
    }
    setIsEditing(false);
  };

  const handleDeleteClick = async () => {
    setIsDeleting(true);
    await onDeleteTask(task._id);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      setIsEditing(false);
      setEditedTitle(task.title);
    }
  };

  // Format date
  const formattedDate = new Date(task.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className={`flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow ${task.completed ? 'opacity-75' : ''}`}>
      <div className="flex-shrink-0">
        <input
          type="checkbox"
          className="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
          checked={task.completed}
          onChange={() => onToggleComplete(task._id, task.completed)}
          aria-label={`Mark "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
        />
      </div>

      <div className="flex-1 min-w-0">
        {isEditing ? (
          <input
            type="text"
            className="w-full px-3 py-1 text-gray-900 bg-gray-50 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleSaveEdit}
            autoFocus
          />
        ) : (
          <div>
            <p className={`text-gray-900 font-medium ${task.completed ? 'line-through text-gray-500' : ''}`}>
              {task.title}
            </p>
            <span className="text-sm text-gray-500">{formattedDate}</span>
          </div>
        )}
      </div>

      <div className="flex gap-2">
        {!isEditing && (
          <>
            <button
              className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
              onClick={() => setIsEditing(true)}
              title="Edit task"
              aria-label={`Edit ${task.title}`}
            >
              ✏️
            </button>
            <button
              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={handleDeleteClick}
              disabled={isDeleting}
              title="Delete task"
              aria-label={`Delete ${task.title}`}
            >
              {isDeleting ? '...' : '🗑️'}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default TaskItem;
