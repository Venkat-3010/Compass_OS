import { Request, Response } from 'express';
import { Thought, Decision, Experiment } from '../models';
import { categorizeThought, synthesizeWeeklyReview, analyzeDecisionOutcome } from '../services/aiCoach';

/**
 * POST /api/v1/ai/categorize
 * body: { thoughtId }
 */
export async function categorize(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const { thoughtId } = req.body as { thoughtId?: string };

    if (!thoughtId) {
      res.status(400).json({ success: false, message: 'thoughtId is required' });
      return;
    }

    const thought = await Thought.findOne({ where: { id: thoughtId, userId } });
    if (!thought) {
      res.status(404).json({ success: false, message: 'Thought not found' });
      return;
    }

    const aiCategory = await categorizeThought(thought.title, thought.description);
    await thought.update({ category: aiCategory });

    res.status(200).json({ success: true, data: thought });
  } catch (err) {
    console.error('categorize error', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

/**
 * POST /api/v1/ai/synthesize-review
 * body: { reviewId }
 */
export async function synthesizeReview(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;

    const thoughts = await Thought.findAll({ where: { userId } });
    const decisions = await Decision.findAll({ where: { userId } });
    const experiments = await Experiment.findAll({ where: { userId } });

    const synthesis = await synthesizeWeeklyReview(
      thoughts.map(t => t.title),
      decisions.map(d => d.title),
      experiments.map(e => e.title)
    );

    res.status(200).json({ success: true, data: { synthesis } });
  } catch (err) {
    console.error('synthesizeReview error', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

/**
 * POST /api/v1/ai/analyze-decision
 * body: { decisionId }
 */
export async function analyzeDecision(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const { decisionId } = req.body as { decisionId?: string };

    if (!decisionId) {
      res.status(400).json({ success: false, message: 'decisionId is required' });
      return;
    }

    const decision = await Decision.findOne({ where: { id: decisionId, userId } });
    if (!decision) {
      res.status(404).json({ success: false, message: 'Decision not found' });
      return;
    }

    const experiments = await Experiment.findAll({ where: { userId, decisionId } });

    const analysis = await analyzeDecisionOutcome(
      decision.title,
      experiments.map(e => `${e.title}: ${e.result}`)
    );

    res.status(200).json({ success: true, data: { analysis } });
  } catch (err) {
    console.error('analyzeDecision error', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}
