import { NextRequest, NextResponse } from "next/server";
import { verifyToken, verifyAdminToken, getTokenFromRequest, getAuthCookie } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    let token = getTokenFromRequest(request);

    // If no token in header, try to get from cookie
    if (!token) {
      token = getAuthCookie(request);
    }

    if (!token) {
      return NextResponse.json(
        { message: "No token provided" },
        { status: 401 }
      );
    }

    // First try to verify as new AuthUser token
    let user = await verifyToken(token);

    // If that fails, try legacy admin token for backward compatibility
    if (!user) {
      const adminUser = await verifyAdminToken(token);
      if (adminUser) {
        user = {
          id: adminUser.username, // Use username as ID for legacy compatibility
          email: adminUser.username,
          role: adminUser.role,
          permissions: adminUser.role === 'admin' ? ['read', 'write', 'delete', 'publish', 'manage_users'] : ['read'],
        };
      }
    }

    if (!user) {
      return NextResponse.json(
        { message: "Invalid or expired token" },
        { status: 401 }
      );
    }

    // Ensure user object is serializable
    const serializableUser = {
      id: user.id,
      email: user.email,
      role: user.role,
      permissions: user.permissions,
      firstName: user.firstName,
      lastName: user.lastName,
    };

    try {
      JSON.stringify(serializableUser);
    } catch (error) {
      console.error('[VERIFY API] User object serialization failed:', error);
      throw error;
    }

    return NextResponse.json({
      message: "Token valid",
      user: serializableUser
    });

  } catch (error) {
    console.error("Token verification error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}