import express from 'express';
import { isAuthenticated, isAdmin } from '../middleware/authMiddleware.js';
import {
  getSkills,
  getSkillById,
  createSkill,
  updateSkill,
  deleteSkill
} from '../controllers/skillController.js';

const router = express.Router();

router.get('/', getSkills);
router.get('/:id', getSkillById);

router.post('/', isAuthenticated, isAdmin, createSkill);
router.put('/:id', isAuthenticated, isAdmin, updateSkill);
router.delete('/:id', isAuthenticated, isAdmin, deleteSkill);

export default router;
