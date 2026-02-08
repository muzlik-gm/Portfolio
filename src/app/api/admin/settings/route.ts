import { NextRequest, NextResponse } from "next/server";
import { dbConnect, Settings } from "@/lib/models";
import { getAuthCookie, verifyAdminToken } from "@/lib/auth";
import { getCachedData, invalidateCache } from "@/lib/cache";
import { createErrorResponse, AuthenticationError } from "@/lib/errors";

export async function GET(request: NextRequest) {
  try {
    const token = getAuthCookie(request);

    if (!token) {
      throw new AuthenticationError('Authentication required');
    }

    const user = await verifyAdminToken(token);

    if (!user) {
      throw new AuthenticationError('Invalid authentication');
    }

    await dbConnect();

    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');

    let query = {};
    if (category) {
      query = { category: category.toLowerCase() };
    }

    // Cache key for settings
    const cacheKey = `settings:${category || 'all'}`;

    const settings = await getCachedData(
      cacheKey,
      () => Settings.find(query)
        .populate('updatedBy', 'firstName lastName email')
        .sort({ category: 1, key: 1 }),
      { ttl: 600 } // 10 minutes TTL for settings
    );

    // Group settings by category for easier frontend consumption
    const groupedSettings = settings.reduce((acc: any, setting: any) => {
      const cat = setting.category;
      if (!acc[cat]) {
        acc[cat] = [];
      }
      acc[cat].push({
        id: setting._id,
        key: setting.key,
        value: setting.value,
        type: setting.type,
        description: setting.description,
        isPublic: setting.isPublic,
        updatedBy: setting.updatedBy,
        updatedAt: setting.updatedAt,
        createdAt: setting.createdAt,
      });
      return acc;
    }, {});

    return NextResponse.json({
      success: true,
      message: "Settings retrieved successfully",
      settings: groupedSettings
    });

  } catch (error) {
    console.error("Get settings error:", error);
    const errorResponse = createErrorResponse(error as Error, '/api/admin/settings');
    return NextResponse.json(errorResponse, {
      status: (error as any).statusCode || 500
    });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const token = getAuthCookie(request);

    if (!token) {
      throw new AuthenticationError('Authentication required');
    }

    const user = await verifyAdminToken(token);

    if (!user) {
      throw new AuthenticationError('Invalid authentication');
    }

    const { settings } = await request.json();

    if (!settings || !Array.isArray(settings)) {
      return NextResponse.json({
        success: false,
        error: { message: "Settings array is required" }
      }, { status: 400 });
    }

    await dbConnect();

    const updatedSettings = [];
    const errors = [];

    // Get user ID from email (since AdminUser uses email as username)
    const { User } = await import("@/lib/models");
    const dbUser = await User.findOne({ email: user.username });
    
    if (!dbUser) {
      throw new AuthenticationError('User not found');
    }

    for (const setting of settings) {
      const { key, value, type, category, description, isPublic } = setting;

      if (!key || value === undefined || !type || !category) {
        errors.push({ key, message: "Key, value, type, and category are required" });
        continue;
      }

      try {
        const updatedSetting = await Settings.findOneAndUpdate(
          { key: key.toLowerCase() },
          {
            value,
            type,
            category: category.toLowerCase(),
            description,
            isPublic: isPublic || false,
            updatedBy: dbUser._id,
            updatedAt: new Date(),
          },
          {
            new: true,
            upsert: true,
            setDefaultsOnInsert: true,
          }
        ).populate('updatedBy', 'firstName lastName email');

        updatedSettings.push({
          id: updatedSetting._id,
          key: updatedSetting.key,
          value: updatedSetting.value,
          type: updatedSetting.type,
          category: updatedSetting.category,
          description: updatedSetting.description,
          isPublic: updatedSetting.isPublic,
          updatedBy: updatedSetting.updatedBy,
          updatedAt: updatedSetting.updatedAt,
          createdAt: updatedSetting.createdAt,
        });
      } catch (error) {
        console.error(`Update setting ${key} error:`, error);
        errors.push({ key, message: "Failed to update setting" });
      }
    }

    // Invalidate settings cache after updates
    await invalidateCache('settings:*');

    return NextResponse.json({
      success: true,
      message: "Settings updated successfully",
      updatedSettings,
      errors: errors.length > 0 ? errors : undefined
    });

  } catch (error) {
    console.error("Update settings error:", error);
    const errorResponse = createErrorResponse(error as Error, '/api/admin/settings');
    return NextResponse.json(errorResponse, {
      status: (error as any).statusCode || 500
    });
  }
}