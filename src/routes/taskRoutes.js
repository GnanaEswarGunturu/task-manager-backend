const express = require('express');
const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats
} = require('../controllers/taskController');
const { authenticate } = require('../middleware/authMiddleware');

const router = express.Router();

/**
 * All task routes require authentication
 */
router.use(authenticate);

/**
 * POST /api/v1/tasks
 * Create a new task
 * Body: { title, description, priority, dueDate }
 */
router.post('/', createTask);

/**
 * GET /api/v1/tasks
 * Get all tasks for logged-in user
 * Query params: ?status=pending&priority=high&sort=-createdAt
 */
router.get('/', getTasks);

/**
 * GET /api/v1/tasks/stats/summary
 * Get task statistics (must come before /:id route)
 */
router.get('/stats/summary', getTaskStats);

/**
 * GET /api/v1/tasks/:id
 * Get a single task by ID
 */
router.get('/:id', getTaskById);

/**
 * PUT /api/v1/tasks/:id
 * Update a task
 * Body: { title, description, status, priority, dueDate }
 */
router.put('/:id', updateTask);

/**
 * DELETE /api/v1/tasks/:id
 * Delete a task
 */
router.delete('/:id', deleteTask);

module.exports = router;
