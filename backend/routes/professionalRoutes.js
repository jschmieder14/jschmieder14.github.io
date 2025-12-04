import express from 'express';
import { isAuthenticated, isAdmin } from '../middleware/authMiddleware.js';
import { 
  getProfessionals, 
  getProfessionalById, 
  createProfessional, 
  updateProfessional, 
  deleteProfessional 
} from '../controllers/professionalController.js';

const router = express.Router();

// GET /api/professional - Get all professionals
router.get('/', getProfessionals);

// GET /api/professional/:id - Get single professional
router.get('/:id', getProfessionalById);

// POST /api/professional - Create new professional
router.post('/', isAuthenticated, isAdmin, createProfessional);

// PUT /api/professional/:id - Update professional
router.put('/:id', isAuthenticated, isAdmin, updateProfessional);

// DELETE /api/professional/:id - Delete professional
router.delete('/:id', isAuthenticated, isAdmin, deleteProfessional);

export default router;
