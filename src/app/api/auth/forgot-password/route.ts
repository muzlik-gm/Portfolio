import { NextRequest, NextResponse } from "next/server";
import { dbConnect, User } from "@/lib/models";
import { sendPasswordResetEmail } from "@/lib/email";
import { emailSchema, validateData } from "@/lib/validation";
import { safeDbOperation } from "@/lib/database";
import { createErrorResponse, ValidationError, AuthenticationError } from "@/lib/errors";
import { z } from "zod";
import crypto from "crypto";

// Secret key for accessing this endpoint (set in environment variables)
const RESET_SECRET = process.env.PASSWORD_RESET_SECRET || 'change-this-secret-key';

const forgotPasswordSchema = z.object({
  email: emailSchema,
  secret: z.string().min(1, 'Secret key is required'),
});

export async function POST(request: NextRequest) {
  try {
    console.log('[FORGOT PASSWORD API] Request received');
    
    // Parse and validate request body
    const body = await request.json();
    const validatedData = validateData(forgotPasswordSchema, body);
    
    // Verify secret key to prevent unauthorized access
    if (validatedData.secret !== RESET_SECRET) {
      console.log('[FORGOT PASSWORD API] Invalid secret key provided');
      throw new AuthenticationError('Unauthorized access');
    }
    
    console.log('[FORGOT PASSWORD API] Email validated:', validatedData.email);

    // Connect to database
    await dbConnect();
    console.log('[FORGOT PASSWORD API] Database connected');

    // Find user by email
    const user = await safeDbOperation(
      () => User.findOne({ email: validatedData.email, isActive: true }),
      'Failed to find user'
    );

    // Always return success to prevent email enumeration attacks
    // But only send email if user exists
    if (user) {
      console.log('[FORGOT PASSWORD API] User found, generating reset token');
      
      // Generate secure reset token
      const resetToken = crypto.randomBytes(32).toString('hex');
      const hashedToken = crypto
        .createHash('sha256')
        .update(resetToken)
        .digest('hex');

      // Set token expiration (1 hour)
      const tokenExpiration = new Date(Date.now() + 60 * 60 * 1000);

      // Save hashed token to database
      await safeDbOperation(async () => {
        user.resetPasswordToken = hashedToken;
        user.resetPasswordExpires = tokenExpiration;
        return await user.save();
      }, 'Failed to save reset token');

      console.log('[FORGOT PASSWORD API] Reset token saved, sending email');

      // Send password reset email
      const emailSent = await sendPasswordResetEmail(
        user.email,
        resetToken, // Send unhashed token in email
        user.firstName
      );

      if (!emailSent) {
        console.error('[FORGOT PASSWORD API] Failed to send email');
        // Don't expose email sending failure to user
      } else {
        console.log('[FORGOT PASSWORD API] Reset email sent successfully');
      }
    } else {
      console.log('[FORGOT PASSWORD API] User not found, but returning success');
    }

    // Always return success message
    return NextResponse.json({
      success: true,
      data: {
        message: "If an account exists with that email, a password reset link has been sent.",
      }
    });

  } catch (error) {
    console.error("[FORGOT PASSWORD API] Error:", error);
    const errorResponse = createErrorResponse(error as Error, '/api/auth/forgot-password');
    return NextResponse.json(errorResponse, {
      status: (error as any).statusCode || 500
    });
  }
}
