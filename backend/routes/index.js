import express from 'express';

const router = express.Router();

router.use('/auth', (await import('./authRoutes.js')).default); 
router.use('/users', (await import('./userRoutes.js')).default);
router.use('/professional', (await import('./professionalRoutes.js')).default);
router.use('/education', (await import('./educationRoutes.js')).default);
router.use('/hobbies', (await import('./hobbyRoutes.js')).default);
router.use('/honors', (await import('./honorsRoutes.js')).default);
router.use('/involvements', (await import('./involvementRoutes.js')).default);
router.use('/leaderships', (await import('./leadershipRoutes.js')).default);
router.use('/memberships', (await import('./membershipRoutes.js')).default);
router.use('/mentorships', (await import('./mentorshipRoutes.js')).default);
router.use('/research', (await import('./researchRoutes.js')).default);
router.use('/skills', (await import('./skillRoutes.js')).default);
router.use('/teaching', (await import('./teachingRoutes.js')).default);
router.use('/volunteering', (await import('./volunteeringRoutes.js')).default);
router.use('/work', (await import('./workRoutes.js')).default);
router.use('/cv', (await import('./pdfRoutes.js')).default); 

router.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Backend is running!' });
});

export default router;