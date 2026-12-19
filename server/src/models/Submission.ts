import mongoose, { Schema, type Document } from 'mongoose';

export interface ISubmission extends Document {
  type: 'idea' | 'initiative' | 'feedback';
  category: string;
  description: string;
  municipality?: string;
  referenceCode: string;
  status: 'received' | 'under_review' | 'archived';
  createdAt: Date;
}

const SubmissionSchema = new Schema<ISubmission>(
  {
    type: {
      type: String,
      required: true,
      enum: ['idea', 'initiative', 'feedback'],
      index: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
      index: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 2000,
    },
    municipality: {
      type: String,
      trim: true,
      maxlength: 80,
    },
    referenceCode: {
      type: String,
      required: true,
      unique: true,
      index: true,
      uppercase: true,
      trim: true,
    },
    status: {
      type: String,
      required: true,
      enum: ['received', 'under_review', 'archived'],
      default: 'received',
    },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

SubmissionSchema.index({ createdAt: -1 });

export const Submission =
  mongoose.models.Submission || mongoose.model<ISubmission>('Submission', SubmissionSchema);
