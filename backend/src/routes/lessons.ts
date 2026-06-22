import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import {
  getLessons,
  createLesson,
  getLessonById,
  updateLesson,
  deleteLesson,
} from '../controllers/lessonsController';

const router = Router();

router.use(authenticate);

router.get('/', getLessons);
router.post('/', createLesson);
router.get('/:id', getLessonById);
router.put('/:id', updateLesson);
router.delete('/:id', deleteLesson);

export default router;
