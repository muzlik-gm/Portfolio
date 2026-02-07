import { NextRequest, NextResponse } from "next/server";
import { dbConnect, User } from "@/lib/models";
import { hashPassword } from "@/lib/auth";
import { sendPasswordChangedEmail } from "@/lib/email";
import { validateData } from "@/lib/validation";
import { safeDbOperation } from "@/lib/database";
import { createErrorResponse, ValidationError, AuthenticationError } from "@/lib/errors";
import { z } from "zod";
import crypto from "crypto";

const resetPasswordSchema = z.object({
  token: z.string().min(1, 'Reset token is required'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters long')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),
  confirmPassword: z.string().min(1, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export async function POST(request: NextRequest) {
  try {
    console.log('[RESET PASSWORD API] Request received');
    
    // Parse and validate request body
    const body = await request.json();
    const validatedData = validateData(resetPasswordSchema, body);
    
    console.log('[RESET PASSWORD API] Data validated');

    // Hash the token from URL to compare with stored hash
    const hashedToken = crypto
      .createHash('sha256')
      .update(validatedData.token)
      .digest('hex');

    // Connect to database
    await dbConnect();
    console.log('[RESET PASSWORD API] Database connected');

    // Find user with valid reset token
    const user = await safeDbOperation(
      () => User.findOne({
        resetPasswordToken: hashedToken,
        resetPasswordExpires: { $gt: Date.now() },
        isActive: true,
      }),
      'Failed to find user'
    );

    if (!user) {
      console.log('[RESET PASSWORD API] Invalid or expired token');
      throw new AuthenticationError('Password reset token is invalid or has expired');
    }

    console.log('[RESET PASSWORD API] Valid token found, updating password');

    // Hash new password
    const hashedPassword = await hashPassword(validatedData.password);

    // Update password and clear reset token fields
    await safeDbOperation(async () => {
      user.password = hashedPassword;
      user.resetPasswordToken = undefined;
      user.resetPasswordExpires = undefined;
      user.failedLoginAttempts = 0; // Reset failed login attempts
      user.lockUntil = undefined; // Unlock account if it was locked
      return await user.save();
    }, 'Failed to update password');

    console.log('[RESET PASSWORD API] Password updated successfully');

    // Send confirmation email
    const emailSent = await sendPasswordChangedEmail(
      user.email,
      user.firstName
    );

    if (!emailSent) {
      console.error('[RESET PASSWORD API] Failed to send confirmation email');
    } else {
      console.log('[RESET PASSWORD API] Confirmation email sent');
    }

    return NextResponse.json({
      success: true,
      data: {
        message: "Password has been reset successfully. You can now log in with your new password.",
      }
    });

  } catch (error) {
    console.error("[RESET PASSWORD API] Error:", error);
    const errorResponse = createErrorResponse(error as Error, '/api/auth/reset-password');
    return NextResponse.json(errorResponse, {
      status: (error as any).statusCode || 500
    });
  }
}
