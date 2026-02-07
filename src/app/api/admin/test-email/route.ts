import { NextRequest, NextResponse } from "next/server";
import { verifyEmailConfig, sendEmail } from "@/lib/email";
import { getAuthCookie, verifyAdminToken } from "@/lib/auth";
import { createErrorResponse, AuthenticationError } from "@/lib/errors";
import { z } from "zod";
import { validateData } from "@/lib/validation";

const testEmailSchema = z.object({
  to: z.string().email('Invalid email address'),
  type: z.enum(['test', 'password-reset', 'password-changed', 'welcome', 'account-locked', 'login-notification']).default('test'),
});

export async function POST(request: NextRequest) {
  try {
    console.log('[TEST EMAIL API] Request received');

    // Verify admin authentication
    const token = getAuthCookie(request);
    if (!token) {
      throw new AuthenticationError('Authentication required');
    }

    const user = await verifyAdminToken(token);
    if (!user || user.role !== 'admin') {
      throw new AuthenticationError('Admin access required');
    }

    // Parse and validate request body
    const body = await request.json();
    const validatedData = validateData(testEmailSchema, body);

    console.log('[TEST EMAIL API] Sending test email to:', validatedData.to);

    // Verify email configuration first
    const isConfigValid = await verifyEmailConfig();
    if (!isConfigValid) {
      return NextResponse.json({
        success: false,
        error: {
          message: 'Email configuration is invalid. Please check your SMTP settings.',
        }
      }, { status: 500 });
    }

    // Send test email
    const testEmailContent = {
      subject: 'Test Email from Your App',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <title>Test Email</title>
        </head>
        <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f7;">
          <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #f4f4f7;">
            <tr>
              <td style="padding: 40px 20px;">
                <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
                  <tr>
                    <td style="padding: 40px; text-align: center;">
                      <h1 style="margin: 0 0 20px; font-size: 24px; font-weight: 600; color: #1a1a1a;">
                        ✅ Email Configuration Test
                      </h1>
                      <p style="margin: 0 0 20px; font-size: 16px; line-height: 24px; color: #4a4a4a;">
                        Congratulations! Your email system is configured correctly.
                      </p>
                      <div style="padding: 20px; background-color: #f0f9ff; border-left: 4px solid #0070f3; border-radius: 4px; margin: 20px 0; text-align: left;">
                        <p style="margin: 0; font-size: 14px; line-height: 22px; color: #1a1a1a;">
                          <strong>Test Details:</strong><br>
                          Sent at: ${new Date().toLocaleString()}<br>
                          Type: ${validatedData.type}<br>
                          From: ${process.env.SMTP_FROM_EMAIL || 'Not configured'}
                        </p>
                      </div>
                      <p style="margin: 0; font-size: 14px; line-height: 22px; color: #666666;">
                        Your password reset, welcome emails, and other notifications will work correctly.
                      </p>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 30px 40px; background-color: #f9f9f9; border-top: 1px solid #e8e8e8; border-radius: 0 0 8px 8px;">
                      <p style="margin: 0; font-size: 12px; line-height: 18px; color: #666666; text-align: center;">
                        This is a test email from ${process.env.SMTP_FROM_NAME || 'Your App'}
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
        </html>
      `,
      text: `
Email Configuration Test

Congratulations! Your email system is configured correctly.

Test Details:
- Sent at: ${new Date().toLocaleString()}
- Type: ${validatedData.type}
- From: ${process.env.SMTP_FROM_EMAIL || 'Not configured'}

Your password reset, welcome emails, and other notifications will work correctly.

---
This is a test email from ${process.env.SMTP_FROM_NAME || 'Your App'}
      `.trim(),
    };

    const emailSent = await sendEmail({
      to: validatedData.to,
      ...testEmailContent,
    });

    if (emailSent) {
      console.log('[TEST EMAIL API] Test email sent successfully');
      return NextResponse.json({
        success: true,
        data: {
          message: 'Test email sent successfully! Check your inbox.',
        }
      });
    } else {
      console.error('[TEST EMAIL API] Failed to send test email');
      return NextResponse.json({
        success: false,
        error: {
          message: 'Failed to send test email. Check server logs for details.',
        }
      }, { status: 500 });
    }

  } catch (error) {
    console.error("[TEST EMAIL API] Error:", error);
    const errorResponse = createErrorResponse(error as Error, '/api/admin/test-email');
    return NextResponse.json(errorResponse, {
      status: (error as any).statusCode || 500
    });
  }
}

// GET endpoint to verify email configuration
export async function GET(request: NextRequest) {
  try {
    console.log('[TEST EMAIL API] Configuration check requested');

    // Verify admin authentication
    const token = getAuthCookie(request);
    if (!token) {
      throw new AuthenticationError('Authentication required');
    }

    const user = await verifyAdminToken(token);
    if (!user || user.role !== 'admin') {
      throw new AuthenticationError('Admin access required');
    }

    // Check if SMTP is configured
    const smtpConfigured = !!(
      process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS
    );

    if (!smtpConfigured) {
      return NextResponse.json({
        success: false,
        data: {
          configured: false,
          message: 'SMTP not configured. Please set SMTP_HOST, SMTP_USER, and SMTP_PASS environment variables.',
          config: {
            host: !!process.env.SMTP_HOST,
            user: !!process.env.SMTP_USER,
            pass: !!process.env.SMTP_PASS,
            fromName: !!process.env.SMTP_FROM_NAME,
            fromEmail: !!process.env.SMTP_FROM_EMAIL,
          }
        }
      });
    }

    // Verify connection
    const isValid = await verifyEmailConfig();

    return NextResponse.json({
      success: true,
      data: {
        configured: true,
        valid: isValid,
        message: isValid
          ? 'Email configuration is valid and ready to use.'
          : 'Email is configured but connection test failed. Check your credentials.',
        config: {
          host: process.env.SMTP_HOST,
          port: process.env.SMTP_PORT || '587',
          secure: process.env.SMTP_SECURE === 'true',
          user: process.env.SMTP_USER,
          fromName: process.env.SMTP_FROM_NAME || 'Your App',
          fromEmail: process.env.SMTP_FROM_EMAIL || process.env.SMTP_USER,
        }
      }
    });

  } catch (error) {
    console.error("[TEST EMAIL API] Error:", error);
    const errorResponse = createErrorResponse(error as Error, '/api/admin/test-email');
    return NextResponse.json(errorResponse, {
      status: (error as any).statusCode || 500
    });
  }
}
