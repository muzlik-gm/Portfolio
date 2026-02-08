import { SecurityLog } from './models';
import { NextRequest } from 'next/server';

export interface SecurityEventData {
  userId?: string;
  email?: string;
  eventType: 'login' | 'logout' | 'password_change' | 'password_reset_request' | 'password_reset_complete' | 'failed_login' | 'account_locked' | 'account_unlocked' | 'settings_change' | 'suspicious_activity';
  success: boolean;
  details?: string;
  metadata?: Record<string, any>;
  request?: NextRequest;
}

/**
 * Log a security event
 */
export async function logSecurityEvent(data: SecurityEventData): Promise<void> {
  try {
    const {
      userId,
      email,
      eventType,
      success,
      details,
      metadata,
      request
    } = data;

    // Extract IP address and user agent from request if provided
    let ipAddress: string | undefined;
    let userAgent: string | undefined;

    if (request) {
      ipAddress = request.headers.get('x-forwarded-for') ||
                  request.headers.get('x-real-ip') ||
                  'unknown';
      userAgent = request.headers.get('user-agent') || 'unknown';
    }

    // Create security log entry
    await SecurityLog.create({
      userId,
      email,
      eventType,
      ipAddress,
      userAgent,
      success,
      details,
      metadata,
      createdAt: new Date(),
    });

    console.log(`[SECURITY] Event logged: ${eventType} - ${success ? 'SUCCESS' : 'FAILURE'}`);
  } catch (error) {
    console.error('[SECURITY] Failed to log security event:', error);
    // Don't throw error to prevent breaking the main flow
  }
}

/**
 * Get security logs for a user
 */
export async function getUserSecurityLogs(
  userId: string,
  limit: number = 50
): Promise<any[]> {
  try {
    const logs = await SecurityLog.find({ userId })
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();

    return logs;
  } catch (error) {
    console.error('[SECURITY] Failed to get user security logs:', error);
    return [];
  }
}

/**
 * Get recent security logs
 */
export async function getRecentSecurityLogs(
  limit: number = 100
): Promise<any[]> {
  try {
    const logs = await SecurityLog.find()
      .sort({ createdAt: -1 })
      .limit(limit)
      .populate('userId', 'email firstName lastName')
      .lean();

    return logs;
  } catch (error) {
    console.error('[SECURITY] Failed to get recent security logs:', error);
    return [];
  }
}

/**
 * Get failed login attempts for an email
 */
export async function getFailedLoginAttempts(
  email: string,
  timeWindowMinutes: number = 15
): Promise<number> {
  try {
    const since = new Date(Date.now() - timeWindowMinutes * 60 * 1000);
    
    const count = await SecurityLog.countDocuments({
      email: email.toLowerCase(),
      eventType: 'failed_login',
      success: false,
      createdAt: { $gte: since },
    });

    return count;
  } catch (error) {
    console.error('[SECURITY] Failed to get failed login attempts:', error);
    return 0;
  }
}

/**
 * Check if account should be locked based on failed attempts
 */
export async function shouldLockAccount(email: string): Promise<boolean> {
  const MAX_FAILED_ATTEMPTS = 5;
  const LOCKOUT_WINDOW_MINUTES = 15;

  const failedAttempts = await getFailedLoginAttempts(email, LOCKOUT_WINDOW_MINUTES);
  return failedAttempts >= MAX_FAILED_ATTEMPTS;
}

/**
 * Get security statistics
 */
export async function getSecurityStats(days: number = 7): Promise<{
  totalEvents: number;
  successfulLogins: number;
  failedLogins: number;
  passwordChanges: number;
  suspiciousActivities: number;
  eventsByType: Record<string, number>;
}> {
  try {
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

    const [
      totalEvents,
      successfulLogins,
      failedLogins,
      passwordChanges,
      suspiciousActivities,
      eventsByType
    ] = await Promise.all([
      SecurityLog.countDocuments({ createdAt: { $gte: since } }),
      SecurityLog.countDocuments({
        eventType: 'login',
        success: true,
        createdAt: { $gte: since }
      }),
      SecurityLog.countDocuments({
        eventType: 'failed_login',
        success: false,
        createdAt: { $gte: since }
      }),
      SecurityLog.countDocuments({
        eventType: 'password_change',
        createdAt: { $gte: since }
      }),
      SecurityLog.countDocuments({
        eventType: 'suspicious_activity',
        createdAt: { $gte: since }
      }),
      SecurityLog.aggregate([
        { $match: { createdAt: { $gte: since } } },
        { $group: { _id: '$eventType', count: { $sum: 1 } } }
      ])
    ]);

    const eventsByTypeMap: Record<string, number> = {};
    eventsByType.forEach((item: any) => {
      eventsByTypeMap[item._id] = item.count;
    });

    return {
      totalEvents,
      successfulLogins,
      failedLogins,
      passwordChanges,
      suspiciousActivities,
      eventsByType: eventsByTypeMap,
    };
  } catch (error) {
    console.error('[SECURITY] Failed to get security stats:', error);
    return {
      totalEvents: 0,
      successfulLogins: 0,
      failedLogins: 0,
      passwordChanges: 0,
      suspiciousActivities: 0,
      eventsByType: {},
    };
  }
}
