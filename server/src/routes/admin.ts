import { Router, type RequestHandler } from 'express';
import mongoose from 'mongoose';
import { z } from 'zod';
import { requireAdminAuth } from '../middleware/adminAuth.js';
import { User } from '../models/User.js';
import { Opportunity } from '../models/Opportunity.js';
import { Activity } from '../models/Activity.js';
import { Submission } from '../models/Submission.js';

function countItems(docs: Array<Record<string, unknown>>, field: string) {
  const counts: Record<string, number> = {};
  for (const doc of docs) {
    const arr = doc[field];
    if (Array.isArray(arr)) {
      for (const item of arr) {
        if (typeof item === 'string' && item.trim()) {
          counts[item] = (counts[item] || 0) + 1;
        }
      }
    }
  }
  return Object.entries(counts)
    .map(([key, count]) => ({ key, count }))
    .sort((a, b) => b.count - a.count);
}

export function createAdminRouter(
  board: 'main' | 'partner',
  authMiddleware: RequestHandler
) {
  const router = Router();
  const boardFilter =
    board === 'main'
      ? { $or: [{ board: 'main' }, { board: { $exists: false } }] }
      : { board: 'partner' };

  router.use((_req, res, next) => {
    res.set('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    res.set('Pragma', 'no-cache');
    res.set('Expires', '0');
    next();
  });

  router.use(authMiddleware);

  // GET /overview — Aggregated youth choices, profiles, and submissions for this board
  router.get('/overview', async (_req, res, next) => {
    try {
      const [profiles, opportunitiesCount, activitiesCount, submissions] = await Promise.all([
        User.find(boardFilter)
          .select('publicReference displayName email phone municipality educationLevel cardImage cardBackImage isRegistered interests skills participationPreferences createdAt')
          .sort({ createdAt: -1 })
          .limit(200)
          .lean(),
        Opportunity.countDocuments(),
        Activity.countDocuments(),
        board === 'main' ? Submission.find().sort({ createdAt: -1 }).limit(100).lean() : Promise.resolve([]),
      ]);

    const municipalityCounts: Record<string, number> = {};
    const educationCounts: Record<string, number> = {};
    for (const p of profiles) {
      const m = typeof p.municipality === 'string' && p.municipality.trim()
        ? p.municipality.trim()
        : 'غير محدد';
      municipalityCounts[m] = (municipalityCounts[m] || 0) + 1;
      if (typeof p.educationLevel === 'string' && p.educationLevel) {
        educationCounts[p.educationLevel] = (educationCounts[p.educationLevel] || 0) + 1;
      }
    }

    res.json({
      stats: {
        totalProfiles: profiles.length,
        totalOpportunities: opportunitiesCount,
        totalActivities: activitiesCount,
        totalSubmissions: submissions.length,
      },
      analytics: {
        interests: countItems(profiles, 'interests'),
        skills: countItems(profiles, 'skills'),
        participation: countItems(profiles, 'participationPreferences'),
        educationLevels: Object.entries(educationCounts)
          .map(([key, count]) => ({ key, count }))
          .sort((a, b) => b.count - a.count),
        municipalities: Object.entries(municipalityCounts)
          .map(([key, count]) => ({ key, count }))
          .sort((a, b) => b.count - a.count),
      },
      profiles,
      submissions,
    });
  } catch (err) {
    next(err);
  }
});

const opportunitySchema = z.object({
  title: z.string().trim().min(3).max(160),
  description: z.string().trim().min(10).max(2000),
  category: z.enum([
    'training',
    'workshops',
    'competitions',
    'volunteering',
    'innovation',
    'entrepreneurship',
  ]),
  location: z.string().trim().min(2).max(120),
  startDate: z.string().min(4),
  registrationUrl: z.string().trim().url().max(500),
  status: z.enum(['open', 'closing_soon', 'closed', 'upcoming']).default('open'),
});

router.post('/opportunities', async (req, res, next) => {
  try {
    const parsed = opportunitySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Validation failed', details: parsed.error.flatten().fieldErrors });
      return;
    }
    const created = await Opportunity.create({
      ...parsed.data,
      startDate: new Date(parsed.data.startDate),
      verified: true,
    });
    res.status(201).json({ opportunity: created });
  } catch (err) {
    next(err);
  }
});

router.delete('/opportunities/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      res.status(400).json({ error: 'Invalid ID' });
      return;
    }
    await Opportunity.findByIdAndDelete(req.params.id);
    res.json({ message: 'Opportunity deleted.' });
  } catch (err) {
    next(err);
  }
});

const activitySchema = z.object({
  title: z.string().trim().min(3).max(160),
  description: z.string().trim().min(10).max(2000),
  category: z.string().trim().min(2).max(80),
  image: z.string().trim().min(1).max(500),
  date: z.string().min(4),
  location: z.string().trim().min(2).max(120),
  status: z.enum(['upcoming', 'ongoing', 'completed']).default('upcoming'),
});

router.post('/activities', async (req, res, next) => {
  try {
    const parsed = activitySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Validation failed', details: parsed.error.flatten().fieldErrors });
      return;
    }
    const created = await Activity.create({
      ...parsed.data,
      date: new Date(parsed.data.date),
    });
    res.status(201).json({ activity: created });
  } catch (err) {
    next(err);
  }
});

router.delete('/activities/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      res.status(400).json({ error: 'Invalid ID' });
      return;
    }
    await Activity.findByIdAndDelete(req.params.id);
    res.json({ message: 'Activity deleted.' });
  } catch (err) {
    next(err);
  }
});

  router.patch('/profiles/:id/status', async (req, res, next) => {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) {
        res.status(400).json({ error: 'Invalid ID' });
        return;
      }
      const isRegistered = Boolean(req.body?.isRegistered);
      const updated = await User.findOneAndUpdate(
        { _id: req.params.id, ...boardFilter },
        { $set: { isRegistered } },
        { new: true }
      )
        .select('publicReference isRegistered')
        .lean();

      if (!updated) {
        res.status(404).json({ error: 'Profile not found' });
        return;
      }
      res.json({ profile: updated });
    } catch (err) {
      next(err);
    }
  });

router.patch('/submissions/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      res.status(400).json({ error: 'Invalid ID' });
      return;
    }
    const status = req.body?.status;
    if (!['received', 'under_review', 'archived'].includes(status)) {
      res.status(400).json({ error: 'Invalid status' });
      return;
    }
    const updated = await Submission.findByIdAndUpdate(
      req.params.id,
      { $set: { status } },
      { new: true }
    ).lean();
    res.json({ submission: updated });
  } catch (err) {
    next(err);
  }
});

  return router;
}

export default createAdminRouter('main', requireAdminAuth);
