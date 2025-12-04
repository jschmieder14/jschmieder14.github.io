import express from 'express';
import { isAuthenticated, isAdmin } from '../middleware/authMiddleware.js';
import {
  getVolunteerings,
  getVolunteeringById,
  createVolunteering,
  updateVolunteering,
  deleteVolunteering
} from '../controllers/volunteeringController.js';

const router = express.Router();

router.get('/', getVolunteerings);
router.get('/:id', getVolunteeringById);

router.post('/', isAuthenticated, isAdmin, createVolunteering);
router.put('/:id', isAuthenticated, isAdmin, updateVolunteering);
router.delete('/:id', isAuthenticated, isAdmin, deleteVolunteering);

export default router;
