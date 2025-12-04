import express from 'express';
import { isAuthenticated, isAdmin } from '../middleware/authMiddleware.js';
import {
  getTeachings, getTeachingById, createTeaching, 
  updateTeaching, deleteTeaching, addCourse, 
  deleteCourse, toggleCourseVisibility 
} from '../controllers/teachingController.js';

const router = express.Router();

router.get('/', getTeachings);
router.get('/:id', getTeachingById);

router.post('/', isAuthenticated, isAdmin, createTeaching);
router.put('/:id', isAuthenticated, isAdmin, updateTeaching);
router.delete('/:id', isAuthenticated, isAdmin, deleteTeaching);
router.post('/:id/courses', isAuthenticated, isAdmin, addCourse);
router.delete('/:teachingId/courses/:courseId', isAuthenticated, isAdmin, deleteCourse);
router.patch('/:teachingId/courses/:courseId/visibility', isAuthenticated, isAdmin, toggleCourseVisibility);

export default router;
