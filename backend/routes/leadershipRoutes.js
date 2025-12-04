import express from 'express';
import { isAuthenticated, isAdmin } from '../middleware/authMiddleware.js';
import {
  getLeaderships,
  getLeadershipById,
  createLeadership,
  updateLeadership,
  deleteLeadership
} from '../controllers/leadershipController.js';

const router = express.Router();

router.get('/', getLeaderships);
router.get('/:id', getLeadershipById);

router.post('/', isAuthenticated, isAdmin, createLeadership);
router.put('/:id', isAuthenticated, isAdmin, updateLeadership);
router.delete('/:id', isAuthenticated, isAdmin, deleteLeadership);

export default router;
