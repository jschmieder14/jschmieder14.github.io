import request from 'supertest';
import express from 'express';
import router from '../researchRoutes.js';
import * as authMiddleware from '../../middleware/authMiddleware.js';
import { jest } from '@jest/globals';

// Mock controllers to return dummy responses
jest.mock('../../controllers/researchController.js', () => ({
  getResearch: jest.fn((req, res) => res.status(200).json({ data: 'getResearch ok' })),
  updateResearch: jest.fn((req, res) => res.status(200).json({ data: 'updateResearch ok' })),
  addExperience: jest.fn((req, res) => res.status(201).json({ experience: {} })),
  deleteExperience: jest.fn((req, res) => res.status(200).json({})),
  toggleExperienceVisibility: jest.fn((req, res) => res.status(200).json({ experience: {} })),
  addPublication: jest.fn((req, res) => res.status(201).json({ publication: {} })),
  deletePublication: jest.fn((req, res) => res.status(200).json({})),
  togglePublicationVisibility: jest.fn((req, res) => res.status(200).json({ publication: {} })),
  addBookChapter: jest.fn((req, res) => res.status(201).json({ bookChapter: {} })),
  deleteBookChapter: jest.fn((req, res) => res.status(200).json({})),
  toggleBookChapterVisibility: jest.fn((req, res) => res.status(200).json({ bookChapter: {} })),
  addOtherMaterial: jest.fn((req, res) => res.status(201).json({ otherMaterial: {} })),
  deleteOtherMaterial: jest.fn((req, res) => res.status(200).json({})),
  toggleOtherMaterialVisibility: jest.fn((req, res) => res.status(200).json({ otherMaterial: {} })),
  addManuscript: jest.fn((req, res) => res.status(201).json({ manuscript: {} })),
  deleteManuscript: jest.fn((req, res) => res.status(200).json({})),
  toggleManuscriptVisibility: jest.fn((req, res) => res.status(200).json({ manuscript: {} })),
  addAbstract: jest.fn((req, res) => res.status(201).json({ abstract: {} })),
  deleteAbstract: jest.fn((req, res) => res.status(200).json({})),
  toggleAbstractVisibility: jest.fn((req, res) => res.status(200).json({ abstract: {} })),
  addPresentation: jest.fn((req, res) => res.status(201).json({ presentation: {} })),
  deletePresentation: jest.fn((req, res) => res.status(200).json({})),
  togglePresentationVisibility: jest.fn((req, res) => res.status(200).json({ presentation: {} })),
}));

const app = express();
app.use(express.json());
app.use('/api/research', router);

// Mock auth middleware to always pass
jest.spyOn(authMiddleware, 'isAuthenticated').mockImplementation(() => (req, res, next) => next());
jest.spyOn(authMiddleware, 'isAdmin').mockImplementation(() => (req, res, next) => next());

app.use('/api/research', router);

describe('Research Router Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Public Routes', () => {
    it('GET /api/research should return 200', async () => {
      await request(app).get('/api/research').expect(200);
    });
  });

  describe('Protected Routes', () => {
    it('PATCH /api/research should return 200', async () => {
      await request(app).patch('/api/research').send({ title: 'Updated' }).expect(200);
    });

    describe('Experiences', () => {
      it('POST /api/research/experiences should return 201', async () => {
        const res = await request(app)
          .post('/api/research/experiences')
          .send({ title: 'Test Experience' })
          .expect(201);
        expect(res.body).toHaveProperty('experience');
      });

      it('DELETE /api/research/experiences/:id should return 200', async () => {
        await request(app).delete('/api/research/experiences/exp-123').expect(200);
      });

      it('PATCH /api/research/experiences/:id/visibility should return 200', async () => {
        const res = await request(app)
          .patch('/api/research/experiences/exp-123/visibility')
          .expect(200);
        expect(res.body).toHaveProperty('experience');
      });
    });

    describe('Publications', () => {
      it('POST /api/research/publications should return 201', async () => {
        const res = await request(app)
          .post('/api/research/publications')
          .send({ title: 'Test Publication' })
          .expect(201);
        expect(res.body).toHaveProperty('publication');
      });

      it('DELETE /api/research/publications/:id should return 200', async () => {
        await request(app).delete('/api/research/publications/pub-123').expect(200);
      });

      it('PATCH /api/research/publications/:id/visibility should return 200', async () => {
        const res = await request(app)
          .patch('/api/research/publications/pub-123/visibility')
          .expect(200);
        expect(res.body).toHaveProperty('publication');
      });
    });

    describe('Book Chapters', () => {
      it('POST /api/research/bookChapters should return 201', async () => {
        const res = await request(app)
          .post('/api/research/bookChapters')
          .send({ title: 'Test Chapter' })
          .expect(201);
        expect(res.body).toHaveProperty('bookChapter');
      });

      it('DELETE /api/research/bookChapters/:id should return 200', async () => {
        await request(app).delete('/api/research/bookChapters/book-123').expect(200);
      });

      it('PATCH /api/research/bookChapters/:id/visibility should return 200', async () => {
        const res = await request(app)
          .patch('/api/research/bookChapters/book-123/visibility')
          .expect(200);
        expect(res.body).toHaveProperty('bookChapter');
      });
    });

    describe('Other Materials', () => {
      it('POST /api/research/otherMaterials should return 201', async () => {
        const res = await request(app)
          .post('/api/research/otherMaterials')
          .send({ title: 'Test Material' })
          .expect(201);
        expect(res.body).toHaveProperty('otherMaterial');
      });

      it('DELETE /api/research/otherMaterials/:id should return 200', async () => {
        await request(app).delete('/api/research/otherMaterials/other-123').expect(200);
      });

      it('PATCH /api/research/otherMaterials/:id/visibility should return 200', async () => {
        const res = await request(app)
          .patch('/api/research/otherMaterials/other-123/visibility')
          .expect(200);
        expect(res.body).toHaveProperty('otherMaterial');
      });
    });

    describe('Manuscripts', () => {
      it('POST /api/research/manuscriptsInPreparation should return 201', async () => {
        const res = await request(app)
          .post('/api/research/manuscriptsInPreparation')
          .send({ title: 'Test Manuscript' })
          .expect(201);
        expect(res.body).toHaveProperty('manuscript');
      });

      it('DELETE /api/research/manuscriptsInPreparation/:id should return 200', async () => {
        await request(app).delete('/api/research/manuscriptsInPreparation/ms-123').expect(200);
      });

      it('PATCH /api/research/manuscriptsInPreparation/:id/visibility should return 200', async () => {
        const res = await request(app)
          .patch('/api/research/manuscriptsInPreparation/ms-123/visibility')
          .expect(200);
        expect(res.body).toHaveProperty('manuscript');
      });
    });

    describe('Abstracts', () => {
      it('POST /api/research/abstracts should return 201', async () => {
        const res = await request(app)
          .post('/api/research/abstracts')
          .send({ title: 'Test Abstract' })
          .expect(201);
        expect(res.body).toHaveProperty('abstract');
      });

      it('DELETE /api/research/abstracts/:id should return 200', async () => {
        await request(app).delete('/api/research/abstracts/abs-123').expect(200);
      });

      it('PATCH /api/research/abstracts/:id/visibility should return 200', async () => {
        const res = await request(app)
          .patch('/api/research/abstracts/abs-123/visibility')
          .expect(200);
        expect(res.body).toHaveProperty('abstract');
      });
    });

    describe('Presentations', () => {
      it('POST /api/research/presentations should return 201', async () => {
        const res = await request(app)
          .post('/api/research/presentations')
          .send({ title: 'Test Presentation' })
          .expect(201);
        expect(res.body).toHaveProperty('presentation');
      });

      it('DELETE /api/research/presentations/:id should return 200', async () => {
        await request(app).delete('/api/research/presentations/pres-123').expect(200);
      });

      it('PATCH /api/research/presentations/:id/visibility should return 200', async () => {
        const res = await request(app)
          .patch('/api/research/presentations/pres-123/visibility')
          .expect(200);
        expect(res.body).toHaveProperty('presentation');
      });
    });
  });
});
