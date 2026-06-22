import { Request, Response } from 'express';
import { Decision } from '../models';

/**
 * GET /api/v1/decisions
 */
export async function getDecisions(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const decisions = await Decision.findAll({ where: { userId }, order: [['createdAt', 'DESC']] });
    res.status(200).json({ success: true, data: decisions });
  } catch (err) {
    console.error('getDecisions error', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

/**
 * POST /api/v1/decisions
 */
export async function createDecision(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const {
      title,
      context = '',
      alternativesJson = '[]',
      chosenOption = '',
      reason = '',
      confidenceScore = 50,
      reviewDate,
      outcome,
      thoughtId,
    } = req.body as {
      title?: string;
      context?: string;
      alternativesJson?: string;
      chosenOption?: string;
      reason?: string;
      confidenceScore?: number;
      reviewDate?: string;
      outcome?: string;
      thoughtId?: string;
    };

    if (!title) {
      res.status(400).json({ success: false, message: 'title is required' });
      return;
    }

    const decision = await Decision.create({
      userId,
      title,
      context,
      alternativesJson,
      chosenOption,
      reason,
      confidenceScore,
      reviewDate: reviewDate || new Date().toISOString().split('T')[0],
      ...(outcome !== undefined && { outcome }),
      ...(thoughtId !== undefined && { thoughtId }),
    });

    res.status(201).json({ success: true, data: decision });
  } catch (err) {
    console.error('createDecision error', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

/**
 * GET /api/v1/decisions/:id
 */
export async function getDecisionById(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const decision = await Decision.findOne({ where: { id: req.params.id, userId } });
    if (!decision) {
      res.status(404).json({ success: false, message: 'Decision not found' });
      return;
    }
    res.status(200).json({ success: true, data: decision });
  } catch (err) {
    console.error('getDecisionById error', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

/**
 * PUT /api/v1/decisions/:id
 */
export async function updateDecision(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const decision = await Decision.findOne({ where: { id: req.params.id, userId } });
    if (!decision) {
      res.status(404).json({ success: false, message: 'Decision not found' });
      return;
    }

    const { title, context, alternativesJson, chosenOption, reason, confidenceScore, reviewDate, outcome, thoughtId } =
      req.body as {
        title?: string;
        context?: string;
        alternativesJson?: string;
        chosenOption?: string;
        reason?: string;
        confidenceScore?: number;
        reviewDate?: string;
        outcome?: string;
        thoughtId?: string | null;
      };

    await decision.update({
      ...(title !== undefined && { title }),
      ...(context !== undefined && { context }),
      ...(alternativesJson !== undefined && { alternativesJson }),
      ...(chosenOption !== undefined && { chosenOption }),
      ...(reason !== undefined && { reason }),
      ...(confidenceScore !== undefined && { confidenceScore }),
      ...(reviewDate !== undefined && { reviewDate }),
      ...(outcome !== undefined && { outcome }),
      ...(thoughtId !== undefined && { thoughtId }),
    });

    res.status(200).json({ success: true, data: decision });
  } catch (err) {
    console.error('updateDecision error', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

/**
 * DELETE /api/v1/decisions/:id
 */
export async function deleteDecision(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const decision = await Decision.findOne({ where: { id: req.params.id, userId } });
    if (!decision) {
      res.status(404).json({ success: false, message: 'Decision not found' });
      return;
    }
    await decision.destroy();
    res.status(204).send();
  } catch (err) {
    console.error('deleteDecision error', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}
