import express from 'express';
import { isAuthenticated, isAdmin } from '../middleware/authMiddleware.js';
import {
  getWorks,
  getWorkById,
  createWork,
  updateWork,
  deleteWork,
  addGrant,
  deleteGrant,
  toggleGrantVisibility
} from '../controllers/workController.js';

const router = express.Router();

router.get('/', getWorks);
router.get('/:id', getWorkById);

router.post('/', isAuthenticated, isAdmin, createWork);
router.put('/:id', isAuthenticated, isAdmin, updateWork);
router.delete('/:id', isAuthenticated, isAdmin, deleteWork);
router.post('/:id/grants', isAuthenticated, isAdmin, addGrant);
router.delete('/:workId/grants/:grantId', isAuthenticated, isAdmin, deleteGrant);
router.patch('/:workId/grants/:grantId/visibility', isAuthenticated, isAdmin, toggleGrantVisibility);

export default router;
