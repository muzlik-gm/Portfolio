import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/lib/models";
import { getAuthCookie, verifyAdminToken } from "@/lib/auth";
import { createErrorResponse, AuthenticationError } from "@/lib/errors";
import { getRecentSecurityLogs, getUserSecurityLogs, getSecurityStats } from "@/lib/security";

export async function GET(request: NextRequest) {
  try {
    console.log('[SECURITY LOGS API] Request received');

    // Verify admin authentication
    const token = getAuthCookie(request);
    if (!token) {
      throw new AuthenticationError('Authentication required');
    }

    const adminUser = await verifyAdminToken(token);
    if (!adminUser || adminUser.role !== 'admin') {
      throw new AuthenticationError('Admin access required');
    }

    // Connect to database
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type') || 'recent';
    const limit = parseInt(searchParams.get('limit') || '50');
    const days = parseInt(searchParams.get('days') || '7');

    let data: any;

    switch (type) {
      case 'stats':
        data = await getSecurityStats(days);
        break;
      
      case 'user':
        const userId = searchParams.get('userId');
        if (!userId) {
          return NextResponse.json({
            success: false,
            error: { message: 'userId parameter required for user logs' }
          }, { status: 400 });
        }
        data = await getUserSecurityLogs(userId, limit);
        break;
      
      case 'recent':
      default:
        data = await getRecentSecurityLogs(limit);
        break;
    }

    return NextResponse.json({
      success: true,
      data,
    });

  } catch (error) {
    console.error("[SECURITY LOGS API] Error:", error);
    const errorResponse = createErrorResponse(error as Error, '/api/admin/security-logs');
    return NextResponse.json(errorResponse, {
      status: (error as any).statusCode || 500
    });
  }
}
