import { Router } from 'express';
import { User, type IUser } from '../models/User.js';
import { createProfileSchema, updateProfileSchema } from '../utils/validation.js';
import { generatePublicReference } from '../utils/reference.js';
import { publicWriteLimiter } from '../middleware/security.js';

const router = Router();

function formatPublicProfile(user: {
  publicReference: string;
  displayName?: string;
  email?: string;
  phone?: string;
  municipality?: string;
  educationLevel?: string;
  interests: string[];
  skills: string[];
  participationPreferences: string[];
  consent: { accepted: boolean; isMinorGuardianConfirmed: boolean; acceptedAt: Date; policyVersion: string };
  createdAt: Date;
  updatedAt: Date;
}) {
  return {
    publicReference: user.publicReference,
    displayName: user.displayName ?? null,
    email: user.email ?? null,
    phone: user.phone ?? null,
    municipality: user.municipality ?? null,
    educationLevel: user.educationLevel ?? null,
    interests: user.interests,
    skills: user.skills,
    participationPreferences: user.participationPreferences,
    consent: user.consent,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

// POST /api/profiles — Create an optional profile with explicit consent
router.post('/', publicWriteLimiter, async (req, res, next) => {
  try {
    const parsed = createProfileSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Validation failed',
        details: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    let publicReference = generatePublicReference('NXT');
    for (let attempt = 0; attempt < 5; attempt++) {
      const exists = await User.exists({ publicReference });
      if (!exists) break;
      publicReference = generatePublicReference('NXT');
    }

    const user = await User.create({
      ...parsed.data,
      publicReference,
      consent: {
        ...parsed.data.consent,
        acceptedAt: new Date(),
      },
    });

    res.status(201).json({
      message: 'Profile saved successfully.',
      profile: formatPublicProfile(user),
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/profiles/:reference — Retrieve profile by public reference
router.get('/:reference', async (req, res, next) => {
  try {
    const ref = String(req.params.reference || '').trim().toUpperCase();
    if (!/^NXT-[A-Z0-9]{6}$/.test(ref)) {
      res.status(400).json({ error: 'Invalid public reference format.' });
      return;
    }

    const user = await User.findOne({ publicReference: ref }).lean<IUser>();
    if (!user) {
      res.status(404).json({ error: 'Profile not found.' });
      return;
    }

    res.json({ profile: formatPublicProfile(user) });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/profiles/:reference — Update interests, skills, participation, or optional info
router.patch('/:reference', publicWriteLimiter, async (req, res, next) => {
  try {
    const ref = String(req.params.reference || '').trim().toUpperCase();
    if (!/^NXT-[A-Z0-9]{6}$/.test(ref)) {
      res.status(400).json({ error: 'Invalid public reference format.' });
      return;
    }

    const parsed = updateProfileSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Validation failed',
        details: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const updated = await User.findOneAndUpdate(
      { publicReference: ref },
      { $set: parsed.data },
      { new: true, runValidators: true }
    ).lean<IUser>();

    if (!updated) {
      res.status(404).json({ error: 'Profile not found.' });
      return;
    }

    res.json({
      message: 'Profile updated successfully.',
      profile: formatPublicProfile(updated),
    });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/profiles/:reference — Permanently delete a profile
router.delete('/:reference', publicWriteLimiter, async (req, res, next) => {
  try {
    const ref = String(req.params.reference || '').trim().toUpperCase();
    if (!/^NXT-[A-Z0-9]{6}$/.test(ref)) {
      res.status(400).json({ error: 'Invalid public reference format.' });
      return;
    }

    const deleted = await User.findOneAndDelete({ publicReference: ref });
    if (!deleted) {
      res.status(404).json({ error: 'Profile not found.' });
      return;
    }

    res.json({ message: 'Profile permanently deleted.' });
  } catch (err) {
    next(err);
  }
});

export default router;
