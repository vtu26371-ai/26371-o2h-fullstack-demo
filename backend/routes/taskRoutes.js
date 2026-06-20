import express from 'express';
import {
  getAllTasks,
  createTaskHandler,
  updateTaskHandler,
  deleteTaskHandler
} from '../controllers/taskController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// Apply auth middleware to all task routes
router.use(authMiddleware);

router.get('/', getAllTasks);
router.post('/', createTaskHandler);
router.put('/:id', updateTaskHandler);
router.delete('/:id', deleteTaskHandler);

export default router;
