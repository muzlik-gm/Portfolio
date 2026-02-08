import mongoose, { Document, Schema } from 'mongoose';

export interface ISecurityLog extends Document {
  userId?: mongoose.Types.ObjectId;
  email?: string;
  eventType: 'login' | 'logout' | 'password_change' | 'password_reset_request' | 'password_reset_complete' | 'failed_login' | 'account_locked' | 'account_unlocked' | 'settings_change' | 'suspicious_activity';
  ipAddress?: string;
  userAgent?: string;
  location?: string;
  success: boolean;
  details?: string;
  metadata?: Record<string, any>;
  createdAt: Date;
}

const SecurityLogSchema: Schema = new Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    index: true,
  },
  email: {
    type: String,
    lowercase: true,
    trim: true,
    index: true,
  },
  eventType: {
    type: String,
    required: true,
    enum: [
      'login',
      'logout',
      'password_change',
      'password_reset_request',
      'password_reset_complete',
      'failed_login',
      'account_locked',
      'account_unlocked',
      'settings_change',
      'suspicious_activity'
    ],
    index: true,
  },
  ipAddress: {
    type: String,
  },
  userAgent: {
    type: String,
  },
  location: {
    type: String,
  },
  success: {
    type: Boolean,
    required: true,
    default: true,
    index: true,
  },
  details: {
    type: String,
  },
  metadata: {
    type: Schema.Types.Mixed,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    index: true,
  },
});

// Create compound indexes for better query performance
SecurityLogSchema.index({ userId: 1, createdAt: -1 });
SecurityLogSchema.index({ email: 1, createdAt: -1 });
SecurityLogSchema.index({ eventType: 1, createdAt: -1 });
SecurityLogSchema.index({ success: 1, createdAt: -1 });

// TTL index to automatically delete logs older than 90 days
SecurityLogSchema.index({ createdAt: 1 }, { expireAfterSeconds: 90 * 24 * 60 * 60 });

export default mongoose.models.SecurityLog || mongoose.model<ISecurityLog>('SecurityLog', SecurityLogSchema);
