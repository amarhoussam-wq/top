import { Router } from 'express';
import { Submission } from '../models/Submission.js';
import { createSubmissionSchema } from '../utils/validation.js';
import { generatePublicReference } from '../utils/reference.js';
import { publicWriteLimiter } from '../middleware/security.js';

const router = Router();

// POST /api/submissions — Submit an idea, initiative, or feedback
router.post('/', publicWriteLimiter, async (req, res, next) => {
  try {
    const parsed = createSubmissionSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Validation failed',
        details: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    let referenceCode = generatePublicReference('SUB');
    for (let attempt = 0; attempt < 5; attempt++) {
      const exists = await Submission.exists({ referenceCode });
      if (!exists) break;
      referenceCode = generatePublicReference('SUB');
    }

    const submission = await Submission.create({
      ...parsed.data,
      referenceCode,
      status: 'received',
    });

    res.status(201).json({
      message: 'Submission received successfully.',
      submission: {
        referenceCode: submission.referenceCode,
        type: submission.type,
        category: submission.category,
        status: submission.status,
        createdAt: submission.createdAt,
      },
    });
  } catch (err) {
    next(err);
  }
});

export default router;
