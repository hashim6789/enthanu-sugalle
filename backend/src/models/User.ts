import { Document, model, Schema } from 'mongoose';

export interface IUser extends Document {
  userName: string;
  email: string;
  password: string;
  about?: string;
  role: 'user' | 'admin';
  displayName?: string;
  profileImage?: string;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    userName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Invalid email format'],
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    about: {
      type: String,
      trim: true,
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
    displayName: {
      type: String,
      trim: true,
    },
    profileImage: {
      type: String,
      match: [/^https?:\/\/.+$/, 'Invalid URL for profile image'],
    },
  },
  {
    timestamps: true,
  },
);

// Indexes for fast lookup
userSchema.index({ username: 1 });
userSchema.index({ email: 1 });

export const UserModel = model<IUser>('User', userSchema);
