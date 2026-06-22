import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { categorize, synthesizeReview, analyzeDecision } from '../controllers/aiCoachController';

const router = Router();

router.use(authenticate);

router.post('/categorize', categorize);
router.post('/synthesize-review', synthesizeReview);
router.post('/analyze-decision', analyzeDecision);

export default router;
