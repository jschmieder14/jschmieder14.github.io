import express from 'express';
import { isAuthenticated, isAdmin } from '../middleware/authMiddleware.js';
import { getUsers, createUser } from '../controllers/userController.js';

const router = express.Router();

// Public routes
router.get('/public', getUsers);

// Protected routes
router.get('/', isAuthenticated, isAdmin, getUsers);
router.post('/', isAuthenticated, isAdmin, createUser);

export default router;
