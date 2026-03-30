import { NextRequest, NextResponse } from 'next/server';
import { dbConnect, User, Content, Analytics, Settings, Message } from '@/lib/models';
import { verifyAdminToken, getTokenFromRequest, getAuthCookie } from '@/lib/auth';
import { getCachedData } from '@/lib/cache';

export async function GET(request: NextRequest) {
  try {
    console.log('[DASHBOARD API] Dashboard data request received');
    console.log('[DASHBOARD API] Request headers:', Object.fromEntries(request.headers.entries()));

    // Verify admin authentication
    let token = getTokenFromRequest(request);

    // If no token in header, try to get from cookie
    if (!token) {
      token = getAuthCookie(request);
    }

    if (!token) {
      console.log('[DASHBOARD API] No token provided in request');
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const adminUser = await verifyAdminToken(token);
    if (!adminUser) {
      console.log('[DASHBOARD API] Admin token verification failed');
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.log('[DASHBOARD API] Admin token verified for user:', adminUser);
    console.log('[DASHBOARD API] Admin user object:', JSON.stringify(adminUser, null, 2));

    console.log('[DASHBOARD API] Connecting to database');
    await dbConnect();
    console.log('[DASHBOARD API] Database connected successfully');

    console.log('[DASHBOARD API] Starting dashboard data aggregation with parallel caching');

    // Cache key for dashboard data
    const cacheKey = `dashboard:admin`;

    // Parallelize data fetching for better performance
    // This allows multiple independent database/cache queries to run concurrently
    const [
      totalUsers,
      messageStats,
      totalContent,
      blogStats,
      projectStats,
      recentActivities,
      systemSettings
    ] = await Promise.all([
      // Get total users count with caching (10 minutes TTL)
      getCachedData(
        `${cacheKey}:totalUsers`,
        () => User.countDocuments({ isActive: true }),
        { ttl: 600 }
      ),
      // Get message statistics with caching (5 minutes TTL)
      getCachedData(
        `${cacheKey}:messageStats`,
        () => Message.aggregate([
          {
            $group: {
              _id: null,
              total: { $sum: 1 },
              unread: {
                $sum: { $cond: [{ $eq: ['$status', 'unread'] }, 1, 0] }
              },
              read: {
                $sum: { $cond: [{ $eq: ['$status', 'read'] }, 1, 0] }
              },
              responded: {
                $sum: { $cond: [{ $eq: ['$status', 'responded'] }, 1, 0] }
              },
              archived: {
                $sum: { $cond: [{ $eq: ['$status', 'archived'] }, 1, 0] }
              }
            }
          }
        ]),
        { ttl: 300 }
      ),
      // Get total content statistics by type with caching (5 minutes TTL)
      getCachedData(
        `${cacheKey}:totalContent`,
        () => Content.countDocuments(),
        { ttl: 300 }
      ),
      getCachedData(
        `${cacheKey}:blogStats`,
        () => Content.aggregate([
          { $match: { type: 'blog' } },
          {
            $group: {
              _id: null,
              total: { $sum: 1 },
              published: {
                $sum: { $cond: [{ $eq: ['$status', 'published'] }, 1, 0] }
              },
              draft: {
                $sum: { $cond: [{ $eq: ['$status', 'draft'] }, 1, 0] }
              }
            }
          }
        ]),
        { ttl: 300 }
      ),
      getCachedData(
        `${cacheKey}:projectStats`,
        () => Content.aggregate([
          { $match: { type: 'project' } },
          {
            $group: {
              _id: null,
              total: { $sum: 1 },
              live: {
                $sum: { $cond: [{ $eq: ['$status', 'published'] }, 1, 0] }
              },
              development: {
                $sum: { $cond: [{ $eq: ['$status', 'draft'] }, 1, 0] }
              }
            }
          }
        ]),
        { ttl: 300 }
      ),
      // Get recent activities from Analytics and Content with caching (2 minutes TTL)
      getCachedData(
        `${cacheKey}:recentActivities`,
        () => Promise.all([
          // Recent content updates - optimized query with projection and limit
          Content.find()
            .sort({ updatedAt: -1 })
            .limit(3)
            .populate('author', 'firstName lastName')
            .select('title status type updatedAt publishedAt')
            .lean(),
          // Recent analytics events - optimized with shorter time window and selective fields
          Analytics.find({
            eventType: { $in: ['content_view', 'page_view'] },
            timestamp: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) }
          })
            .sort({ timestamp: -1 })
            .limit(2)
            .select('eventType url timestamp')
            .lean()
        ]),
        { ttl: 120 }
      ),
      // Get system status from settings with caching (15 minutes TTL)
      getCachedData(
        `${cacheKey}:systemSettings`,
        () => Settings.find({
          category: 'system',
          isPublic: false
        }).select('key value description').lean(),
        { ttl: 900 }
      )
    ]);

    // Format recent activities
    const formattedActivities: Array<{
      icon: string;
      message: string;
      timeAgo: string;
      type: string;
    }> = [];

    // Add content activities - optimized processing
    recentActivities[0]?.forEach(content => {
      let icon = '📝';
      let message = '';

      if (content.status === 'published') {
        if (content.type === 'blog') {
          message = `Blog post "${content.title?.slice(0, 30)}${content.title?.length > 30 ? '...' : ''}" published`;
          icon = '✅';
        } else if (content.type === 'project') {
          message = `Project "${content.title?.slice(0, 30)}${content.title?.length > 30 ? '...' : ''}" went live`;
          icon = '🚀';
        }
      } else if (content.status === 'draft') {
        if (content.type === 'blog') {
          message = `Blog post draft "${content.title?.slice(0, 30)}${content.title?.length > 30 ? '...' : ''}" updated`;
          icon = '📝';
        } else if (content.type === 'project') {
          message = `Project "${content.title?.slice(0, 30)}${content.title?.length > 30 ? '...' : ''}" updated`;
          icon = '🔄';
        }
      }

      const timeDiff = Date.now() - new Date(content.updatedAt).getTime();
      const timeAgo = timeDiff < 60 * 60 * 1000
        ? `${Math.floor(timeDiff / (60 * 1000))}m ago`
        : timeDiff < 24 * 60 * 60 * 1000
        ? `${Math.floor(timeDiff / (60 * 60 * 1000))}h ago`
        : `${Math.floor(timeDiff / (24 * 60 * 60 * 1000))}d ago`;

      formattedActivities.push({
        icon,
        message,
        timeAgo,
        type: 'content'
      });
    });

    // Add analytics activities - simplified and optimized
    recentActivities[1]?.forEach(analytic => {
      const message = analytic.eventType === 'content_view'
        ? `Content viewed: ${analytic.url?.slice(0, 40)}${analytic.url?.length > 40 ? '...' : ''}`
        : `Page visited: ${analytic.url?.slice(0, 40)}${analytic.url?.length > 40 ? '...' : ''}`;

      const timeDiff = Date.now() - new Date(analytic.timestamp).getTime();
      const timeAgo = timeDiff < 60 * 60 * 1000
        ? `${Math.floor(timeDiff / (60 * 1000))}m ago`
        : timeDiff < 24 * 60 * 60 * 1000
        ? `${Math.floor(timeDiff / (60 * 60 * 1000))}h ago`
        : `${Math.floor(timeDiff / (24 * 60 * 60 * 1000))}d ago`;

      formattedActivities.push({
        icon: '👁️',
        message,
        timeAgo,
        type: 'analytics'
      });
    });

    // Sort activities by time (most recent first) and limit to 5
    formattedActivities.sort((a, b) => {
      const aTime = a.timeAgo.includes('m ago') ? parseInt(a.timeAgo) * 60 * 1000 :
                   a.timeAgo.includes('h ago') ? parseInt(a.timeAgo) * 60 * 60 * 1000 :
                   parseInt(a.timeAgo) * 24 * 60 * 60 * 1000;
      const bTime = b.timeAgo.includes('m ago') ? parseInt(b.timeAgo) * 60 * 1000 :
                   b.timeAgo.includes('h ago') ? parseInt(b.timeAgo) * 60 * 60 * 1000 :
                   parseInt(b.timeAgo) * 24 * 60 * 60 * 1000;
      return aTime - bTime;
    });

    const recentActivitiesLimited = formattedActivities.slice(0, 5);

    // Prepare response data
    const responseData = {
      totalUsers,
      totalContent,
      messageStats: {
        totalMessages: messageStats[0]?.total || 0,
        unreadMessages: messageStats[0]?.unread || 0,
        readMessages: messageStats[0]?.read || 0,
        respondedMessages: messageStats[0]?.responded || 0,
        archivedMessages: messageStats[0]?.archived || 0
      },
      contentStats: {
        totalPosts: blogStats[0]?.total || 0,
        publishedPosts: blogStats[0]?.published || 0,
        draftPosts: blogStats[0]?.draft || 0,
        totalProjects: projectStats[0]?.total || 0,
        liveProjects: projectStats[0]?.live || 0,
        devProjects: projectStats[0]?.development || 0
      },
      recentActivities: recentActivitiesLimited,
      systemStatus: systemSettings.reduce((acc, setting) => {
        acc[setting.key] = setting.value;
        return acc;
      }, {} as Record<string, unknown>)
    };

    console.log('[DASHBOARD API] Prepared response data successfully');
    console.log('[DASHBOARD API] Dashboard API completed successfully');
    return NextResponse.json(responseData);

  } catch (error) {
    console.error('Dashboard API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Optional: POST for future dashboard configuration
export async function POST() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 });
}