import express from 'express';
import { isAuthenticated, isAdmin } from '../middleware/authMiddleware.js';
import { getInvolvements, getInvolvementById, createInvolvement, updateInvolvement, deleteInvolvement } from '../controllers/involvementController.js';

const router = express.Router();

router.get('/', getInvolvements);
router.get('/:id', getInvolvementById);

router.post('/', isAuthenticated, isAdmin, createInvolvement);
router.put('/:id', isAuthenticated, isAdmin, updateInvolvement);
router.delete('/:id', isAuthenticated, isAdmin, deleteInvolvement);

export default router;
