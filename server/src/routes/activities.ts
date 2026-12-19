import { Router } from 'express';
import { Activity } from '../models/Activity.js';

const router = Router();

// GET /api/activities — List youth activities and initiatives
router.get('/', async (req, res, next) => {
  try {
    const { category, status } = req.query;
    const filter: Record<string, unknown> = {};

    if (typeof category === 'string' && category.trim() && category !== 'all') {
      filter.category = category.trim();
    }
    if (typeof status === 'string' && status.trim() && status !== 'all') {
      filter.status = status.trim().toLowerCase();
    }

    const activities = await Activity.find(filter)
      .sort({ date: -1, createdAt: -1 })
      .limit(100)
      .lean();

    res.json({ activities });
  } catch (err) {
    next(err);
  }
});

export default router;
