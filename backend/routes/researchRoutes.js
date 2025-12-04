import express from 'express';
import { isAuthenticated, isAdmin } from '../middleware/authMiddleware.js';
import {   getResearch, updateResearch, 
  addExperience, deleteExperience, toggleExperienceVisibility,
  addPublication, deletePublication, togglePublicationVisibility,
  addBookChapter, deleteBookChapter, toggleBookChapterVisibility,
  addOtherMaterial, deleteOtherMaterial, toggleOtherMaterialVisibility,
  addManuscript, deleteManuscript, toggleManuscriptVisibility,
  addAbstract, deleteAbstract, toggleAbstractVisibility,
  addPresentation, deletePresentation, togglePresentationVisibility } from '../controllers/researchController.js';

const router = express.Router();

router.get('/', getResearch);
router.patch('/', isAuthenticated, isAdmin, updateResearch);

// Experiences
router.post('/experiences', isAuthenticated, isAdmin, addExperience);
router.delete('/experiences/:id', isAuthenticated, isAdmin, deleteExperience);
router.patch('/experiences/:id/visibility', isAuthenticated, isAdmin, toggleExperienceVisibility);

// Publications
router.post('/publications', isAuthenticated, isAdmin, addPublication);
router.delete('/publications/:id', isAuthenticated, isAdmin, deletePublication);
router.patch('/publications/:id/visibility', isAuthenticated, isAdmin, togglePublicationVisibility);

// Book Chapters
router.post('/bookChapters', isAuthenticated, isAdmin, addBookChapter);
router.delete('/bookChapters/:id', isAuthenticated, isAdmin, deleteBookChapter);
router.patch('/bookChapters/:id/visibility', isAuthenticated, isAdmin, toggleBookChapterVisibility);

// Other Materials
router.post('/otherMaterials', isAuthenticated, isAdmin, addOtherMaterial);
router.delete('/otherMaterials/:id', isAuthenticated, isAdmin, deleteOtherMaterial);
router.patch('/otherMaterials/:id/visibility', isAuthenticated, isAdmin, toggleOtherMaterialVisibility);

// Manuscripts in Preparation
router.post('/manuscriptsInPreparation', isAuthenticated, isAdmin, addManuscript);
router.delete('/manuscriptsInPreparation/:id', isAuthenticated, isAdmin, deleteManuscript);
router.patch('/manuscriptsInPreparation/:id/visibility', isAuthenticated, isAdmin, toggleManuscriptVisibility);

// Abstracts
router.post('/abstracts', isAuthenticated, isAdmin, addAbstract);
router.delete('/abstracts/:id', isAuthenticated, isAdmin, deleteAbstract);
router.patch('/abstracts/:id/visibility', isAuthenticated, isAdmin, toggleAbstractVisibility);

// Presentations
router.post('/presentations', isAuthenticated, isAdmin, addPresentation);
router.delete('/presentations/:id', isAuthenticated, isAdmin, deletePresentation);
router.patch('/presentations/:id/visibility', isAuthenticated, isAdmin, togglePresentationVisibility);

export default router;
