import express from 'express';
import { isAuthenticated, isAdmin } from '../middleware/authMiddleware.js';
import { 
  getMentorships, 
  getMentorshipById, 
  createMentorship, 
  updateMentorship, 
  deleteMentorship 
} from '../controllers/mentorshipController.js';

const router = express.Router();

router.get('/', getMentorships);
router.get('/:id', getMentorshipById);

router.post('/', isAuthenticated, isAdmin, createMentorship);
router.put('/:id', isAuthenticated, isAdmin, updateMentorship);
router.delete('/:id', isAuthenticated, isAdmin, deleteMentorship);

export default router;
