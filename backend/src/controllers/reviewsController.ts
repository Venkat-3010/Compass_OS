import { Request, Response } from 'express';
import { Review } from '../models';

/**
 * GET /api/v1/reviews
 */
export async function getReviews(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const reviews = await Review.findAll({ where: { userId }, order: [['createdAt', 'DESC']] });
    res.status(200).json({ success: true, data: reviews });
  } catch (err) {
    console.error('getReviews error', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

/**
 * POST /api/v1/reviews
 */
export async function createReview(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const {
      reviewDate,
      wins = '',
      failures = '',
      lessonsLearned = '',
      nextFocus = '',
    } = req.body as {
      reviewDate?: string;
      wins?: string;
      failures?: string;
      lessonsLearned?: string;
      nextFocus?: string;
    };

    if (!reviewDate) {
      res.status(400).json({ success: false, message: 'reviewDate is required' });
      return;
    }

    const review = await Review.create({ userId, reviewDate, wins, failures, lessonsLearned, nextFocus });
    res.status(201).json({ success: true, data: review });
  } catch (err) {
    console.error('createReview error', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

/**
 * GET /api/v1/reviews/:id
 */
export async function getReviewById(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const review = await Review.findOne({ where: { id: req.params.id, userId } });
    if (!review) {
      res.status(404).json({ success: false, message: 'Review not found' });
      return;
    }
    res.status(200).json({ success: true, data: review });
  } catch (err) {
    console.error('getReviewById error', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

/**
 * PUT /api/v1/reviews/:id
 */
export async function updateReview(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const review = await Review.findOne({ where: { id: req.params.id, userId } });
    if (!review) {
      res.status(404).json({ success: false, message: 'Review not found' });
      return;
    }

    const { reviewDate, wins, failures, lessonsLearned, nextFocus } = req.body as {
      reviewDate?: string;
      wins?: string;
      failures?: string;
      lessonsLearned?: string;
      nextFocus?: string;
    };

    await review.update({
      ...(reviewDate !== undefined && { reviewDate }),
      ...(wins !== undefined && { wins }),
      ...(failures !== undefined && { failures }),
      ...(lessonsLearned !== undefined && { lessonsLearned }),
      ...(nextFocus !== undefined && { nextFocus }),
    });

    res.status(200).json({ success: true, data: review });
  } catch (err) {
    console.error('updateReview error', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

/**
 * DELETE /api/v1/reviews/:id
 */
export async function deleteReview(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user!.id;
    const review = await Review.findOne({ where: { id: req.params.id, userId } });
    if (!review) {
      res.status(404).json({ success: false, message: 'Review not found' });
      return;
    }
    await review.destroy();
    res.status(204).send();
  } catch (err) {
    console.error('deleteReview error', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}
