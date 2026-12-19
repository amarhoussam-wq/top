import mongoose, { Schema, type Document } from 'mongoose';

export type OpportunityCategory =
  | 'training'
  | 'workshops'
  | 'competitions'
  | 'volunteering'
  | 'innovation'
  | 'entrepreneurship';

export type OpportunityStatus = 'open' | 'closing_soon' | 'closed' | 'upcoming';

export interface IOpportunity extends Document {
  title: string;
  description: string;
  category: OpportunityCategory;
  location: string;
  startDate: Date;
  registrationUrl: string;
  status: OpportunityStatus;
  verified: boolean;
  createdAt: Date;
}

const OpportunitySchema = new Schema<IOpportunity>(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    description: { type: String, required: true, trim: true, maxlength: 2000 },
    category: {
      type: String,
      required: true,
      enum: [
        'training',
        'workshops',
        'competitions',
        'volunteering',
        'innovation',
        'entrepreneurship',
      ],
      index: true,
    },
    location: { type: String, required: true, trim: true, maxlength: 120 },
    startDate: { type: Date, required: true, index: true },
    registrationUrl: { type: String, required: true, trim: true, maxlength: 500 },
    status: {
      type: String,
      required: true,
      enum: ['open', 'closing_soon', 'closed', 'upcoming'],
      default: 'open',
      index: true,
    },
    verified: { type: Boolean, default: true, index: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

OpportunitySchema.index({ title: 'text', description: 'text', location: 'text' });

export const Opportunity =
  mongoose.models.Opportunity || mongoose.model<IOpportunity>('Opportunity', OpportunitySchema);
