import { Request, Response } from 'express';
import { Lesson } from '../models';

/**
 * GET /api/v1/lessons
 */
export async function getLessons(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const lessons = await Lesson.findAll({ where: { userId }, order: [['createdAt', 'DESC']] });
    res.status(200).json({ success: true, data: lessons });
  } catch (err) {
    console.error('getLessons error', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

/**
 * POST /api/v1/lessons
 */
export async function createLesson(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const { title, lesson, category = 'General', experimentId } = req.body as {
      title?: string;
      lesson?: string;
      category?: string;
      experimentId?: string;
    };

    if (!title || !lesson) {
      res.status(400).json({ success: false, message: 'title and lesson are required' });
      return;
    }

    const created = await Lesson.create({
      userId,
      title,
      lesson,
      category,
      ...(experimentId !== undefined && { experimentId }),
    });

    res.status(201).json({ success: true, data: created });
  } catch (err) {
    console.error('createLesson error', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

/**
 * GET /api/v1/lessons/:id
 */
export async function getLessonById(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const found = await Lesson.findOne({ where: { id: req.params.id, userId } });
    if (!found) {
      res.status(404).json({ success: false, message: 'Lesson not found' });
      return;
    }
    res.status(200).json({ success: true, data: found });
  } catch (err) {
    console.error('getLessonById error', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

/**
 * PUT /api/v1/lessons/:id
 */
export async function updateLesson(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const found = await Lesson.findOne({ where: { id: req.params.id, userId } });
    if (!found) {
      res.status(404).json({ success: false, message: 'Lesson not found' });
      return;
    }

    const { title, lesson, category, experimentId } = req.body as {
      title?: string;
      lesson?: string;
      category?: string;
      experimentId?: string | null;
    };

    await found.update({
      ...(title !== undefined && { title }),
      ...(lesson !== undefined && { lesson }),
      ...(category !== undefined && { category }),
      ...(experimentId !== undefined && { experimentId }),
    });

    res.status(200).json({ success: true, data: found });
  } catch (err) {
    console.error('updateLesson error', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

/**
 * DELETE /api/v1/lessons/:id
 */
export async function deleteLesson(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const found = await Lesson.findOne({ where: { id: req.params.id, userId } });
    if (!found) {
      res.status(404).json({ success: false, message: 'Lesson not found' });
      return;
    }
    await found.destroy();
    res.status(204).send();
  } catch (err) {
    console.error('deleteLesson error', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}
