import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import {
  getReviews,
  createReview,
  getReviewById,
  updateReview,
  deleteReview,
} from '../controllers/reviewsController';

const router = Router();

router.use(authenticate);

router.get('/', getReviews);
router.post('/', createReview);
router.get('/:id', getReviewById);
router.put('/:id', updateReview);
router.delete('/:id', deleteReview);

export default router;
