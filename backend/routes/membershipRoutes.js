import express from 'express';
import { isAuthenticated, isAdmin } from '../middleware/authMiddleware.js';
import {
  getMemberships,
  getMembershipById,
  createMembership,
  updateMembership,
  deleteMembership
} from '../controllers/membershipController.js';

const router = express.Router();

router.get('/', getMemberships);
router.get('/:id', getMembershipById);

router.post('/', isAuthenticated, isAdmin, createMembership);
router.put('/:id', isAuthenticated, isAdmin, updateMembership);
router.delete('/:id', isAuthenticated, isAdmin, deleteMembership);

export default router;
