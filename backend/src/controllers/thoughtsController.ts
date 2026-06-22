import { Request, Response } from 'express';
import { Op } from 'sequelize';
import { Thought } from '../models';

/**
 * GET /api/v1/thoughts
 */
export async function getThoughts(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const { status, search } = req.query as { status?: string; search?: string };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const where: any = { userId };
    if (status) where.status = status;
    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } },
      ];
    }

    const thoughts = await Thought.findAll({ where, order: [['createdAt', 'DESC']] });
    res.status(200).json({ success: true, data: thoughts });
  } catch (err) {
    console.error('getThoughts error', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

/**
 * POST /api/v1/thoughts
 */
export async function createThought(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const { title, description, category = 'Uncategorized', status = 'active' } = req.body as {
      title?: string;
      description?: string;
      category?: string;
      status?: string;
    };

    if (!title || !description) {
      res.status(400).json({ success: false, message: 'title and description are required' });
      return;
    }

    const thought = await Thought.create({ userId, title, description, category, status });
    res.status(201).json({ success: true, data: thought });
  } catch (err) {
    console.error('createThought error', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

/**
 * GET /api/v1/thoughts/:id
 */
export async function getThoughtById(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const thought = await Thought.findOne({ where: { id: req.params.id, userId } });
    if (!thought) {
      res.status(404).json({ success: false, message: 'Thought not found' });
      return;
    }
    res.status(200).json({ success: true, data: thought });
  } catch (err) {
    console.error('getThoughtById error', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

/**
 * PUT /api/v1/thoughts/:id
 */
export async function updateThought(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const thought = await Thought.findOne({ where: { id: req.params.id, userId } });
    if (!thought) {
      res.status(404).json({ success: false, message: 'Thought not found' });
      return;
    }

    const { title, description, category, status } = req.body as {
      title?: string;
      description?: string;
      category?: string;
      status?: string;
    };

    await thought.update({
      ...(title !== undefined && { title }),
      ...(description !== undefined && { description }),
      ...(category !== undefined && { category }),
      ...(status !== undefined && { status }),
    });

    res.status(200).json({ success: true, data: thought });
  } catch (err) {
    console.error('updateThought error', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

/**
 * DELETE /api/v1/thoughts/:id
 */
export async function deleteThought(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const thought = await Thought.findOne({ where: { id: req.params.id, userId } });
    if (!thought) {
      res.status(404).json({ success: false, message: 'Thought not found' });
      return;
    }
    await thought.destroy();
    res.status(204).send();
  } catch (err) {
    console.error('deleteThought error', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}
