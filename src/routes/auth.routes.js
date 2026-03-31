import express from 'express';
import { registerController } from '../controllers/auth.controller.js';
import { loginController  } from '../controllers/login.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { dashboardController } from '../controllers/dashboard.controller.js';
import { addTodo } from '../controllers/todo.controller.js';
import { getTodo } from '../controllers/todo.controller.js';
import { updateTodo } from '../controllers/todo.controller.js';
import { deleteTodo } from '../controllers/todo.controller.js';
import { ApiError } from '../utils/api.errors.js';

const router = express.Router();
router.get('/dashboard', authMiddleware, dashboardController); //yo kasari use hunxa vanda authmiddleware maa verify hunxa user use of token then balla dashboard khulxxa
router.get('/todo', authMiddleware, getTodo);

router.post('/addTodo', authMiddleware, addTodo);
router.put('/todos/:todoId', authMiddleware, updateTodo);
router.delete('/todos/:todoId', authMiddleware, deleteTodo);

// POST /api/auth/register
router.post('/register', registerController);
router.post('/login', loginController);

export default router;