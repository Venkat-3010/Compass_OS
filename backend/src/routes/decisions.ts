import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import {
  getDecisions,
  createDecision,
  getDecisionById,
  updateDecision,
  deleteDecision,
} from '../controllers/decisionsController';

const router = Router();

router.use(authenticate);

router.get('/', getDecisions);
router.post('/', createDecision);
router.get('/:id', getDecisionById);
router.put('/:id', updateDecision);
router.delete('/:id', deleteDecision);

export default router;
