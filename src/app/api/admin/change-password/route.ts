import { NextRequest, NextResponse } from "next/server";
import { dbConnect, User } from "@/lib/models";
import { hashPassword, verifyPassword } from "@/lib/auth";
import { getAuthCookie, verifyAdminToken } from "@/lib/auth";
import { sendPasswordChangedEmail } from "@/lib/email";
import { validateData } from "@/lib/validation";
import { safeDbOperation } from "@/lib/database";
import { createErrorResponse, AuthenticationError, ValidationError } from "@/lib/errors";
import { z } from "zod";

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string()
    .min(8, 'Password must be at least 8 characters long')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),
  confirmPassword: z.string().min(1, 'Please confirm your password'),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
}).refine((data) => data.currentPassword !== data.newPassword, {
  message: "New password must be different from current password",
  path: ["newPassword"],
});

export async function POST(request: NextRequest) {
  try {
    console.log('[CHANGE PASSWORD API] Request received');

    // Verify admin authentication
    const token = getAuthCookie(request);
    if (!token) {
      throw new AuthenticationError('Authentication required');
    }

    const adminUser = await verifyAdminToken(token);
    if (!adminUser) {
      throw new AuthenticationError('Invalid authentication');
    }

    console.log('[CHANGE PASSWORD API] User authenticated:', adminUser.username);

    // Parse and validate request body
    const body = await request.json();
    const validatedData = validateData(changePasswordSchema, body);

    // Connect to database
    await dbConnect();
    console.log('[CHANGE PASSWORD API] Database connected');

    // Find user
    const user = await safeDbOperation(
      () => User.findOne({ email: adminUser.username, isActive: true }),
      'Failed to find user'
    );

    if (!user) {
      throw new AuthenticationError('User not found');
    }

    console.log('[CHANGE PASSWORD API] User found, verifying current password');

    // Verify current password
    const isCurrentPasswordValid = await verifyPassword(
      validatedData.currentPassword,
      user.password
    );

    if (!isCurrentPasswordValid) {
      throw new ValidationError(
        { currentPassword: ['Current password is incorrect'] },
        'Current password is incorrect'
      );
    }

    console.log('[CHANGE PASSWORD API] Current password verified, updating to new password');

    // Hash new password
    const hashedPassword = await hashPassword(validatedData.newPassword);

    // Update password
    await safeDbOperation(async () => {
      user.password = hashedPassword;
      user.updatedAt = new Date();
      return await user.save();
    }, 'Failed to update password');

    console.log('[CHANGE PASSWORD API] Password updated successfully');

    // Send confirmation email
    const emailSent = await sendPasswordChangedEmail(
      user.email,
      user.firstName
    );

    if (!emailSent) {
      console.error('[CHANGE PASSWORD API] Failed to send confirmation email');
    } else {
      console.log('[CHANGE PASSWORD API] Confirmation email sent');
    }

    return NextResponse.json({
      success: true,
      data: {
        message: "Password changed successfully. You can now log in with your new password.",
      }
    });

  } catch (error) {
    console.error("[CHANGE PASSWORD API] Error:", error);
    const errorResponse = createErrorResponse(error as Error, '/api/admin/change-password');
    return NextResponse.json(errorResponse, {
      status: (error as any).statusCode || 500
    });
  }
}
