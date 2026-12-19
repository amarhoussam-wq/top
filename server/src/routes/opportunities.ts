import { Router } from 'express';
import mongoose from 'mongoose';
import { Opportunity } from '../models/Opportunity.js';

const router = Router();

// GET /api/opportunities — List verified opportunities with optional category & search filter
router.get('/', async (req, res, next) => {
  try {
    const { category, search, status } = req.query;
    const filter: Record<string, unknown> = { verified: true };

    if (typeof category === 'string' && category.trim() && category !== 'all') {
      filter.category = category.trim().toLowerCase();
    }

    if (typeof status === 'string' && status.trim() && status !== 'all') {
      filter.status = status.trim().toLowerCase();
    }

    if (typeof search === 'string' && search.trim()) {
      const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      filter.$or = [{ title: regex }, { description: regex }, { location: regex }];
    }

    const opportunities = await Opportunity.find(filter)
      .sort({ startDate: 1, createdAt: -1 })
      .limit(100)
      .lean();

    res.json({ opportunities });
  } catch (err) {
    next(err);
  }
});

// GET /api/opportunities/:id — Retrieve a single verified opportunity
router.get('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      res.status(400).json({ error: 'Invalid opportunity ID.' });
      return;
    }

    const opportunity = await Opportunity.findOne({
      _id: req.params.id,
      verified: true,
    }).lean();

    if (!opportunity) {
      res.status(404).json({ error: 'Opportunity not found.' });
      return;
    }

    res.json({ opportunity });
  } catch (err) {
    next(err);
  }
});

export default router;
