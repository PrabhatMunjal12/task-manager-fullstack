import Task from '../models/Task.js';
import mongoose from 'mongoose';

// Check if database is connected
const isDBConnected = () => {
  return mongoose.connection.readyState === 1;
};

// Mock data for offline mode
let mockTasks = [
  {
    _id: '1',
    title: 'Sample Task 1',
    completed: false,
    description: 'This is a sample task',
    priority: 'medium',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: '2',
    title: 'Sample Task 2',
    completed: true,
    description: 'Another sample task',
    priority: 'high',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export const getAllTasks = async (req, res) => {
  try {
    if (!isDBConnected()) {
      return res.status(200).json({
        success: true,
        count: mockTasks.length,
        data: mockTasks,
        message: 'Running in offline mode - using mock data',
      });
    }

    const tasks = await Task.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to retrieve tasks',
    });
  }
};

export const getTaskById = async (req, res) => {
  try {
    if (!isDBConnected()) {
      const task = mockTasks.find(t => t._id === req.params.id);
      if (!task) {
        return res.status(404).json({
          success: false,
          error: 'Task not found',
        });
      }
      return res.status(200).json({
        success: true,
        data: task,
      });
    }

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        error: 'Task not found',
      });
    }

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to retrieve task',
    });
  }
};

export const createTask = async (req, res) => {
  try {
    const { title, description, priority } = req.body;

    // Validation
    if (!title || typeof title !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Task title is required and must be a string',
      });
    }

    if (title.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Task title cannot be empty',
      });
    }

    if (!isDBConnected()) {
      const newTask = {
        _id: Date.now().toString(),
        title: title.trim(),
        description: description || '',
        priority: priority || 'medium',
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      mockTasks.push(newTask);

      return res.status(201).json({
        success: true,
        data: newTask,
        message: 'Task created successfully (offline mode)',
      });
    }

    const task = await Task.create({
      title: title.trim(),
      description: description || '',
      priority: priority || 'medium',
      completed: false,
    });

    res.status(201).json({
      success: true,
      data: task,
      message: 'Task created successfully',
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message || 'Failed to create task',
    });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, completed, description, priority } = req.body;

    if (!isDBConnected()) {
      const taskIndex = mockTasks.findIndex(t => t._id === id);
      if (taskIndex === -1) {
        return res.status(404).json({
          success: false,
          error: 'Task not found',
        });
      }

      // Update fields if provided
      if (typeof completed === 'boolean') {
        mockTasks[taskIndex].completed = completed;
      }

      if (title && typeof title === 'string' && title.trim().length > 0) {
        mockTasks[taskIndex].title = title.trim();
      }

      if (description !== undefined) {
        mockTasks[taskIndex].description = description;
      }

      if (priority && ['low', 'medium', 'high'].includes(priority)) {
        mockTasks[taskIndex].priority = priority;
      }

      mockTasks[taskIndex].updatedAt = new Date();

      return res.status(200).json({
        success: true,
        data: mockTasks[taskIndex],
        message: 'Task updated successfully (offline mode)',
      });
    }

    // Check if task exists
    let task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        error: 'Task not found',
      });
    }

    // Update fields if provided
    if (typeof completed === 'boolean') {
      task.completed = completed;
    }

    if (title && typeof title === 'string' && title.trim().length > 0) {
      task.title = title.trim();
    }

    if (description !== undefined) {
      task.description = description;
    }

    if (priority && ['low', 'medium', 'high'].includes(priority)) {
      task.priority = priority;
    }

    task = await task.save();

    res.status(200).json({
      success: true,
      data: task,
      message: 'Task updated successfully',
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message || 'Failed to update task',
    });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isDBConnected()) {
      const taskIndex = mockTasks.findIndex(t => t._id === id);
      if (taskIndex === -1) {
        return res.status(404).json({
          success: false,
          error: 'Task not found',
        });
      }

      const deletedTask = mockTasks.splice(taskIndex, 1)[0];

      return res.status(200).json({
        success: true,
        data: deletedTask,
        message: 'Task deleted successfully (offline mode)',
      });
    }

    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        error: 'Task not found',
      });
    }

    res.status(200).json({
      success: true,
      data: task,
      message: 'Task deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to delete task',
    });
  }
};

export const deleteAllTasks = async (req, res) => {
  try {
    if (!isDBConnected()) {
      const deletedCount = mockTasks.length;
      mockTasks.length = 0; // Clear all tasks

      return res.status(200).json({
        success: true,
        data: { deletedCount },
        message: `${deletedCount} tasks deleted successfully (offline mode)`,
      });
    }

    const result = await Task.deleteMany({});

    res.status(200).json({
      success: true,
      data: result,
      message: `${result.deletedCount} tasks deleted successfully`,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to delete all tasks',
    });
  }
};

export const getTasksByStatus = async (req, res) => {
  try {
    const { status } = req.params;
    const isCompleted = status === 'completed';

    if (!isDBConnected()) {
      const tasks = mockTasks.filter(task => task.completed === isCompleted);

      return res.status(200).json({
        success: true,
        count: tasks.length,
        data: tasks,
      });
    }

    const tasks = await Task.find({ completed: isCompleted }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to retrieve tasks',
    });
  }
};

export const searchTasks = async (req, res) => {
  try {
    const { query } = req.params;

    if (!isDBConnected()) {
      const tasks = mockTasks.filter(task =>
        task.title.toLowerCase().includes(query.toLowerCase())
      );

      return res.status(200).json({
        success: true,
        count: tasks.length,
        data: tasks,
      });
    }

    const tasks = await Task.find({
      title: { $regex: query, $options: 'i' },
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to search tasks',
    });
  }
};

export const getTasksByPriority = async (req, res) => {
  try {
    const { priority } = req.params;

    if (!['low', 'medium', 'high'].includes(priority)) {
      return res.status(400).json({
        success: false,
        error: 'Priority must be low, medium, or high',
      });
    }

    if (!isDBConnected()) {
      const tasks = mockTasks.filter(task => task.priority === priority);

      return res.status(200).json({
        success: true,
        count: tasks.length,
        data: tasks,
      });
    }

    const tasks = await Task.find({ priority }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to retrieve tasks',
    });
  }
};
