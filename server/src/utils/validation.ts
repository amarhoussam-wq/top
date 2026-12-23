import { z } from 'zod';

export const ALLOWED_INTERESTS = [
  'ai',
  'programming',
  'cybersecurity',
  'entrepreneurship',
  'education',
  'innovation',
  'volunteering',
  'culture_sports',
  'environment',
] as const;

export const ALLOWED_SKILLS = [
  'web_dev',
  'mobile_apps',
  'ai_tools',
  'graphic_design',
  'video_production',
  'digital_marketing',
  'project_management',
  'public_speaking',
] as const;

export const ALLOWED_PARTICIPATION = [
  'training_activities',
  'workshops',
  'innovation_events',
  'volunteering',
  'youth_initiatives',
  'project_development',
] as const;

const optionalTrimmedString = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((val) => (val === '' ? undefined : val));

const cardImageSchema = z
  .string()
  .regex(/^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/, 'Invalid image format')
  .max(1_500_000, 'Image size is too large (max 1 MB)')
  .optional()
  .or(z.literal(''))
  .transform((val) => (val === '' ? undefined : val));

export const createProfileSchema = z.object({
  displayName: optionalTrimmedString(80),
  email: z
    .string()
    .trim()
    .email('Invalid email address')
    .max(120)
    .optional()
    .or(z.literal(''))
    .transform((val) => (val === '' ? undefined : val)),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\s()-]{6,20}$/, 'Invalid phone number')
    .optional()
    .or(z.literal(''))
    .transform((val) => (val === '' ? undefined : val)),
  municipality: optionalTrimmedString(80),
  cardImage: cardImageSchema,
  cardBackImage: cardImageSchema,
  educationLevel: z.enum(['primary', 'middle', 'high', 'university']).optional(),
  interests: z.array(z.enum(ALLOWED_INTERESTS)).max(9).default([]),
  skills: z.array(z.enum(ALLOWED_SKILLS)).max(8).default([]),
  participationPreferences: z.array(z.enum(ALLOWED_PARTICIPATION)).max(6).default([]),
  consent: z.object({
    accepted: z.literal(true, {
      errorMap: () => ({ message: 'Explicit privacy consent is required to save a profile.' }),
    }),
    isMinorGuardianConfirmed: z.boolean().default(false),
    policyVersion: z.string().max(16).default('1.0'),
  }),
});

export const updateProfileSchema = z
  .object({
    displayName: optionalTrimmedString(80),
    email: z
      .string()
      .trim()
      .email('Invalid email address')
      .max(120)
      .optional()
      .or(z.literal(''))
      .transform((val) => (val === '' ? undefined : val)),
    phone: z
      .string()
      .trim()
      .regex(/^[0-9+\s()-]{6,20}$/, 'Invalid phone number')
      .optional()
      .or(z.literal(''))
      .transform((val) => (val === '' ? undefined : val)),
    municipality: optionalTrimmedString(80),
  cardImage: cardImageSchema,
  cardBackImage: cardImageSchema,
  educationLevel: z.enum(['primary', 'middle', 'high', 'university']).optional(),
    interests: z.array(z.enum(ALLOWED_INTERESTS)).max(9).optional(),
    skills: z.array(z.enum(ALLOWED_SKILLS)).max(8).optional(),
    participationPreferences: z.array(z.enum(ALLOWED_PARTICIPATION)).max(6).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update.',
  });

export const createSubmissionSchema = z.object({
  type: z.enum(['idea', 'initiative', 'feedback']),
  category: z.string().trim().min(2).max(80),
  description: z.string().trim().min(10, 'Description must be at least 10 characters').max(2000),
  municipality: optionalTrimmedString(80),
});
