import { NextRequest, NextResponse } from "next/server";
import { dbConnect, User } from "@/lib/models";
import { verifyPassword, generateToken } from "@/lib/auth";
import { emailSchema } from "@/lib/validation";
import { validateData } from "@/lib/validation";
import { safeDbOperation } from "@/lib/database";
import { AuthenticationError, createErrorResponse } from "@/lib/errors";
import { logSecurityEvent, shouldLockAccount } from "@/lib/security";
import { z } from "zod";

interface LoginRequest {
  email: string;
  password: string;
}

export async function POST(request: NextRequest) {
    try {
      // Parse and validate request body
      const body = await request.json();
      const validatedData: LoginRequest = validateData(
        z.object({
          email: emailSchema,
          password: z.string().min(1, 'Password is required'), // Basic validation, full check during verify
        }),
        body
      );

      // Check if account should be locked due to failed attempts
      const accountShouldBeLocked = await shouldLockAccount(validatedData.email);
      if (accountShouldBeLocked) {
        await logSecurityEvent({
          email: validatedData.email,
          eventType: 'account_locked',
          success: false,
          details: 'Account locked due to multiple failed login attempts',
          request,
        });
        throw new AuthenticationError('Account temporarily locked due to multiple failed login attempts. Please try again later or reset your password.');
      }

      // Connect to database
      await dbConnect();

      // Find user by email with safe database operation
      const user = await safeDbOperation(
        () => User.findOne({ email: validatedData.email }),
        'Failed to find user'
      );

      if (!user || !user.isActive) {
        // Log failed login attempt
        await logSecurityEvent({
          email: validatedData.email,
          eventType: 'failed_login',
          success: false,
          details: 'Invalid email or user inactive',
          request,
        });
        throw new AuthenticationError('Invalid email or password');
      }
      // Verify password
      const isPasswordValid = await verifyPassword(validatedData.password, user.password);

      if (!isPasswordValid) {
        // Log failed login attempt
        await logSecurityEvent({
          userId: user._id.toString(),
          email: user.email,
          eventType: 'failed_login',
          success: false,
          details: 'Invalid password',
          request,
        });
        throw new AuthenticationError('Invalid email or password');
      }

     // Update last login with safe database operation
     await safeDbOperation(async () => {
       user.lastLogin = new Date();
       return await user.save();
     }, 'Failed to update last login');

     // Convert Mongoose document to plain object to avoid DataCloneError
     const userObject = user.toObject ? user.toObject() : user;

     // Log successful login
     await logSecurityEvent({
       userId: userObject._id.toString(),
       email: userObject.email,
       eventType: 'login',
       success: true,
       details: 'Successful login',
       request,
     });

     // Generate JWT token
     const token = await generateToken({
       id: userObject._id.toString(),
       email: userObject.email,
       role: String(userObject.role), // Ensure role is a plain string
       permissions: Array.isArray(userObject.permissions) ? userObject.permissions : [], // Ensure permissions is a plain array
       firstName: userObject.firstName,
       lastName: userObject.lastName,
     });
     const response = NextResponse.json({
       success: true,
       data: {
         message: "Login successful",
         user: {
           id: userObject._id,
           email: userObject.email,
           role: userObject.role,
           permissions: userObject.permissions,
           firstName: userObject.firstName,
           lastName: userObject.lastName,
         }
       }
     });

     // Set the token as an httpOnly cookie
     response.cookies.set('adminToken', token, {
       httpOnly: true,
       secure: process.env.NODE_ENV === 'production',
       sameSite: 'strict',
       maxAge: 60 * 60 * 24, // 24 hours
       path: '/'
     });

     return response;

   } catch (error) {
     console.error("Login error:", error);

     // Handle different error types with consistent response format
     const errorResponse = createErrorResponse(error as Error, '/api/admin/login');

     return NextResponse.json(errorResponse, {
       status: (error as any).statusCode || 500
     });
   }
 }