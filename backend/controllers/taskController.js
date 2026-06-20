import { v4 as uuidv4 } from 'uuid';
import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  getTaskById
} from '../models/taskModel.js';

const VALID_STATUSES = ['Pending', 'In Progress', 'Completed'];

export const getAllTasks = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const status = req.query.status || 'All';
    const search = req.query.search || '';
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 6;
    const sort = req.query.sort || 'desc';

    const result = await getTasks(userId, { status, search, page, limit, sort });

    res.status(200).json({
      tasks: result.tasks,
      total: result.total,
      page,
      limit,
      totalPages: Math.ceil(result.total / limit)
    });
  } catch (error) {
    next(error);
  }
};

export const createTaskHandler = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { title, description, status = 'Pending' } = req.body;

    if (!title || typeof title !== 'string' || title.trim().length < 3) {
      return res.status(400).json({ error: 'Title is required and must be at least 3 characters long' });
    }

    if (!description || typeof description !== 'string' || description.trim().length < 20) {
      return res.status(400).json({ error: 'Description is required and must be at least 20 characters long' });
    }

    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({ error: `Status must be one of: ${VALID_STATUSES.join(', ')}` });
    }

    const taskId = uuidv4();
    const newTask = await createTask(taskId, userId, title.trim(), description.trim(), status);

    res.status(201).json(newTask);
  } catch (error) {
    next(error);
  }
};

export const updateTaskHandler = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const taskId = req.params.id;
    const { title, description, status } = req.body;

    // Check if task exists and belongs to user
    const existingTask = await getTaskById(taskId, userId);
    if (!existingTask) {
      return res.status(404).json({ error: 'Task not found or unauthorized' });
    }

    const updates = {};

    if (title !== undefined) {
      if (typeof title !== 'string' || title.trim().length < 3) {
        return res.status(400).json({ error: 'Title must be at least 3 characters long' });
      }
      updates.title = title.trim();
    }

    if (description !== undefined) {
      if (typeof description !== 'string' || description.trim().length < 20) {
        return res.status(400).json({ error: 'Description must be at least 20 characters long' });
      }
      updates.description = description.trim();
    }

    if (status !== undefined) {
      if (!VALID_STATUSES.includes(status)) {
        return res.status(400).json({ error: `Status must be one of: ${VALID_STATUSES.join(', ')}` });
      }
      updates.status = status;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: 'No valid update fields provided' });
    }

    const updatedTask = await updateTask(taskId, userId, updates);
    res.status(200).json(updatedTask);
  } catch (error) {
    next(error);
  }
};

export const deleteTaskHandler = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const taskId = req.params.id;

    const existingTask = await getTaskById(taskId, userId);
    if (!existingTask) {
      return res.status(404).json({ error: 'Task not found or unauthorized' });
    }

    await deleteTask(taskId, userId);
    res.status(200).json({ message: 'Task deleted successfully', id: taskId });
  } catch (error) {
    next(error);
  }
};
