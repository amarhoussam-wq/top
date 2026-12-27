import mongoose, { Schema, type Document } from 'mongoose';

export interface IConsent {
  accepted: boolean;
  isMinorGuardianConfirmed: boolean;
  acceptedAt: Date;
  policyVersion: string;
}

export interface IUser extends Document {
  displayName?: string;
  email?: string;
  phone?: string;
  municipality?: string;
  educationLevel?: 'primary' | 'middle' | 'high' | 'university';
  cardImage?: string;
  cardBackImage?: string;
  isRegistered?: boolean;
  board?: 'main' | 'partner';
  interests: string[];
  skills: string[];
  participationPreferences: string[];
  publicReference: string;
  consent: IConsent;
  createdAt: Date;
  updatedAt: Date;
}

const ConsentSchema = new Schema<IConsent>(
  {
    accepted: { type: Boolean, required: true },
    isMinorGuardianConfirmed: { type: Boolean, default: false },
    acceptedAt: { type: Date, required: true, default: Date.now },
    policyVersion: { type: String, required: true, default: '1.0' },
  },
  { _id: false }
);

const UserSchema = new Schema<IUser>(
  {
    displayName: {
      type: String,
      trim: true,
      maxlength: 80,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: 120,
    },
    phone: {
      type: String,
      trim: true,
      maxlength: 30,
    },
    municipality: {
      type: String,
      trim: true,
      maxlength: 80,
    },
    educationLevel: {
      type: String,
      enum: ['primary', 'middle', 'high', 'university'],
    },
    cardImage: {
      type: String,
      maxlength: 1500000,
    },
    cardBackImage: {
      type: String,
      maxlength: 1500000,
    },
    isRegistered: {
      type: Boolean,
      default: false,
      index: true,
    },
    board: {
      type: String,
      enum: ['main', 'partner'],
      default: 'main',
      index: true,
    },
    interests: {
      type: [String],
      default: [],
    },
    skills: {
      type: [String],
      default: [],
    },
    participationPreferences: {
      type: [String],
      default: [],
    },
    publicReference: {
      type: String,
      required: true,
      unique: true,
      index: true,
      uppercase: true,
      trim: true,
    },
    consent: {
      type: ConsentSchema,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

UserSchema.index({ createdAt: -1 });

export const User = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
