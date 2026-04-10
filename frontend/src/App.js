import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterButtons from './components/FilterButtons';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all'); // all, active, completed

  // Fetch tasks on component mount
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(`${API_URL}/api/tasks`);
      setTasks(res.data.data || []);
    } catch (err) {
      setError('Failed to load tasks. Please make sure the backend server is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (title, priority = 'medium') => {
    try {
      const res = await axios.post(`${API_URL}/api/tasks`, { title, priority });
      setTasks([...tasks, res.data.data]);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create task');
      console.error(err);
    }
  };

  const updateTask = async (id, updates) => {
    try {
      const res = await axios.patch(`${API_URL}/api/tasks/${id}`, updates);
      setTasks(tasks.map((task) => (task._id === id ? res.data.data : task)));
      setError(null);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update task');
      console.error(err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/api/tasks/${id}`);
      setTasks(tasks.filter((task) => task._id !== id));
      setError(null);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to delete task');
      console.error(err);
    }
  };

  const toggleComplete = (id, completed) => {
    updateTask(id, { completed: !completed });
  };

  const editTask = (id, newTitle) => {
    updateTask(id, { title: newTitle });
  };

  // Filter tasks based on filter state
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const completedCount = tasks.filter((t) => t.completed).length;
  const activeCount = tasks.length - completedCount;

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
      <header className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6">
        <h1 className="text-3xl font-bold mb-2">Task Manager</h1>
        <p className="text-blue-100">Stay organized and productive</p>
      </header>

      <main className="p-6">
        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Task Form */}
        <TaskForm onAddTask={addTask} />

        {/* Statistics */}
        <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-800">{tasks.length}</div>
            <div className="text-sm text-gray-600">Total</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{activeCount}</div>
            <div className="text-sm text-gray-600">Active</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{completedCount}</div>
            <div className="text-sm text-gray-600">Completed</div>
          </div>
        </div>

        {/* Filter Buttons */}
        <FilterButtons filter={filter} onFilterChange={setFilter} />

        {/* Loading State */}
        {loading && (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <p className="mt-2 text-gray-600">Loading tasks...</p>
          </div>
        )}

        {/* Tasks List */}
        {!loading && (
          <TaskList
            tasks={filteredTasks}
            onToggleComplete={toggleComplete}
            onDeleteTask={deleteTask}
            onEditTask={editTask}
          />
        )}

        {/* Empty State */}
        {!loading && filteredTasks.length === 0 && tasks.length > 0 && (
          <div className="text-center py-8 text-gray-500">
            No tasks in this category
          </div>
        )}

        {!loading && tasks.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No tasks yet. Create one to get started!
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
