import express from 'express';
import { login, createFirstAdmin } from '../controllers/authController.js';

const router = express.Router();

router.post('/login', login);
router.post('/admin/setup', createFirstAdmin); // Run once on site setup 

export default router;