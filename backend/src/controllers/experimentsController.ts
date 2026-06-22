import { Request, Response } from 'express';
import { Experiment } from '../models';

/**
 * GET /api/v1/experiments
 */
export async function getExperiments(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const experiments = await Experiment.findAll({ where: { userId }, order: [['createdAt', 'DESC']] });
    res.status(200).json({ success: true, data: experiments });
  } catch (err) {
    console.error('getExperiments error', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

/**
 * POST /api/v1/experiments
 */
export async function createExperiment(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const {
      title,
      hypothesis = '',
      metricName = 'N/A',
      targetValue = 0,
      currentValue = 0,
      status = 'active',
      startDate,
      endDate,
      result = 'Pending',
      decisionId,
    } = req.body as {
      title?: string;
      hypothesis?: string;
      metricName?: string;
      targetValue?: number;
      currentValue?: number;
      status?: string;
      startDate?: string;
      endDate?: string;
      result?: string;
      decisionId?: string;
    };

    if (!title) {
      res.status(400).json({ success: false, message: 'title is required' });
      return;
    }

    const today = new Date().toISOString().split('T')[0];
    const experiment = await Experiment.create({
      userId,
      title,
      hypothesis,
      metricName,
      targetValue,
      currentValue,
      status,
      startDate: startDate || today,
      endDate: endDate || today,
      result,
      ...(decisionId !== undefined && { decisionId }),
    });

    res.status(201).json({ success: true, data: experiment });
  } catch (err) {
    console.error('createExperiment error', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

/**
 * GET /api/v1/experiments/:id
 */
export async function getExperimentById(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const experiment = await Experiment.findOne({ where: { id: req.params.id, userId } });
    if (!experiment) {
      res.status(404).json({ success: false, message: 'Experiment not found' });
      return;
    }
    res.status(200).json({ success: true, data: experiment });
  } catch (err) {
    console.error('getExperimentById error', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

/**
 * PUT /api/v1/experiments/:id
 */
export async function updateExperiment(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const experiment = await Experiment.findOne({ where: { id: req.params.id, userId } });
    if (!experiment) {
      res.status(404).json({ success: false, message: 'Experiment not found' });
      return;
    }

    const { title, hypothesis, metricName, targetValue, currentValue, status, startDate, endDate, result, decisionId } =
      req.body as {
        title?: string;
        hypothesis?: string;
        metricName?: string;
        targetValue?: number;
        currentValue?: number;
        status?: string;
        startDate?: string;
        endDate?: string;
        result?: string;
        decisionId?: string | null;
      };

    await experiment.update({
      ...(title !== undefined && { title }),
      ...(hypothesis !== undefined && { hypothesis }),
      ...(metricName !== undefined && { metricName }),
      ...(targetValue !== undefined && { targetValue }),
      ...(currentValue !== undefined && { currentValue }),
      ...(status !== undefined && { status }),
      ...(startDate !== undefined && { startDate }),
      ...(endDate !== undefined && { endDate }),
      ...(result !== undefined && { result }),
      ...(decisionId !== undefined && { decisionId }),
    });

    res.status(200).json({ success: true, data: experiment });
  } catch (err) {
    console.error('updateExperiment error', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

/**
 * DELETE /api/v1/experiments/:id
 */
export async function deleteExperiment(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const experiment = await Experiment.findOne({ where: { id: req.params.id, userId } });
    if (!experiment) {
      res.status(404).json({ success: false, message: 'Experiment not found' });
      return;
    }
    await experiment.destroy();
    res.status(204).send();
  } catch (err) {
    console.error('deleteExperiment error', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}
