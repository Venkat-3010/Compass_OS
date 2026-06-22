import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import {
  getThoughts,
  createThought,
  getThoughtById,
  updateThought,
  deleteThought,
} from '../controllers/thoughtsController';

const router = Router();

router.use(authenticate);

router.get('/', getThoughts);
router.post('/', createThought);
router.get('/:id', getThoughtById);
router.put('/:id', updateThought);
router.delete('/:id', deleteThought);

export default router;
