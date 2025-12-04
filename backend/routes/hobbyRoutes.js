import express from 'express';
import { isAuthenticated, isAdmin } from '../middleware/authMiddleware.js';
import { getHobbies, getHobbyById, createHobby, updateHobby, deleteHobby } from '../controllers/hobbyController.js';

const router = express.Router();

router.get('/', getHobbies);
router.get('/:id', getHobbyById);

router.post('/', isAuthenticated, isAdmin, createHobby);
router.put('/:id', isAuthenticated, isAdmin, updateHobby);
router.delete('/:id', isAuthenticated, isAdmin, deleteHobby);

export default router;
