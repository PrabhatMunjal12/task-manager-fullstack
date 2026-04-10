import express from 'express';
import {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  deleteAllTasks,
  getTasksByStatus,
  getTasksByPriority,
  searchTasks,
} from '../controllers/taskController.js';

const router = express.Router();

// Task CRUD routes
router.get('/', getAllTasks);
router.get('/:id', getTaskById);
router.post('/', createTask);
router.patch('/:id', updateTask);
router.delete('/:id', deleteTask);
router.delete('/', deleteAllTasks);

// Additional feature routes
router.get('/status/:status', getTasksByStatus);
router.get('/priority/:priority', getTasksByPriority);
router.get('/search/:query', searchTasks);

export default router;
