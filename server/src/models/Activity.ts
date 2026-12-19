import mongoose, { Schema, type Document } from 'mongoose';

export type ActivityStatus = 'upcoming' | 'ongoing' | 'completed';

export interface IActivity extends Document {
  title: string;
  description: string;
  category: string;
  image: string;
  date: Date;
  location: string;
  status: ActivityStatus;
  createdAt: Date;
}

const ActivitySchema = new Schema<IActivity>(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    description: { type: String, required: true, trim: true, maxlength: 2000 },
    category: { type: String, required: true, trim: true, maxlength: 80, index: true },
    image: { type: String, required: true, trim: true, maxlength: 500 },
    date: { type: Date, required: true, index: true },
    location: { type: String, required: true, trim: true, maxlength: 120 },
    status: {
      type: String,
      required: true,
      enum: ['upcoming', 'ongoing', 'completed'],
      default: 'upcoming',
      index: true,
    },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const Activity =
  mongoose.models.Activity || mongoose.model<IActivity>('Activity', ActivitySchema);
