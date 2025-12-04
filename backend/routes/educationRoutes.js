import express from 'express';
import { isAuthenticated, isAdmin } from '../middleware/authMiddleware.js';
import { getEducations, getEducationById, createEducation, updateEducation, deleteEducation } from '../controllers/educationController.js';

const router = express.Router();

router.get('/', getEducations);
router.get('/:id', getEducationById);

router.post('/', isAuthenticated, isAdmin, createEducation);
router.put('/:id', isAuthenticated, isAdmin, updateEducation);
router.delete('/:id', isAuthenticated, isAdmin, deleteEducation);

export default router;
