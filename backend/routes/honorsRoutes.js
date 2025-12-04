import express from 'express';
import { isAuthenticated, isAdmin } from '../middleware/authMiddleware.js';
import { getHonors, getHonorById, createHonor, updateHonor, deleteHonor } from '../controllers/honorsController.js';

const router = express.Router();

router.get('/', getHonors);
router.get('/:id', getHonorById);

router.post('/', isAuthenticated, isAdmin, createHonor);
router.put('/:id', isAuthenticated, isAdmin, updateHonor);
router.delete('/:id', isAuthenticated, isAdmin, deleteHonor);

export default router;
