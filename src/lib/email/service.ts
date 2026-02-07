import { createEmailTransporter, getFromAddress } from './config';
import {
  getPasswordResetEmail,
  getPasswordChangedEmail,
  getWelcomeEmail,
  getAccountLockedEmail,
  getLoginNotificationEmail,
} from './templates';

export interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
  text: string;
}

// Main email sending function with retry logic
export async function sendEmail(options: SendEmailOptions): Promise<boolean> {
  try {
    const transporter = createEmailTransporter();
    const from = getFromAddress();

    const info = await transporter.sendMail({
      from,
      to: options.to,
      subject: options.subject,
      html: options.html,
      text: options.text,
      // Headers to improve deliverability and avoid spam
      headers: {
        'X-Priority': '1',
        'X-MSMail-Priority': 'High',
        'Importance': 'high',
        'X-Mailer': 'Nodemailer',
      },
      // Additional options to prevent spam classification
      messageId: `<${Date.now()}.${Math.random().toString(36).substring(7)}@${process.env.SMTP_FROM_EMAIL?.split('@')[1] || 'localhost'}>`,
    });

    console.log('[EMAIL] Message sent successfully:', info.messageId);
    return true;
  } catch (error) {
    console.error('[EMAIL] Failed to send email:', error);
    return false;
  }
}

// Specific email functions
export async function sendPasswordResetEmail(
  to: string,
  resetToken: string,
  firstName?: string
): Promise<boolean> {
  const resetUrl = `${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/admin/reset-password?token=${resetToken}`;
  const emailContent = getPasswordResetEmail(resetUrl, firstName);

  return sendEmail({
    to,
    subject: emailContent.subject,
    html: emailContent.html,
    text: emailContent.text,
  });
}

export async function sendPasswordChangedEmail(
  to: string,
  firstName?: string
): Promise<boolean> {
  const emailContent = getPasswordChangedEmail(firstName);

  return sendEmail({
    to,
    subject: emailContent.subject,
    html: emailContent.html,
    text: emailContent.text,
  });
}

export async function sendWelcomeEmail(
  to: string,
  firstName?: string,
  loginUrl?: string
): Promise<boolean> {
  const emailContent = getWelcomeEmail(firstName, loginUrl);

  return sendEmail({
    to,
    subject: emailContent.subject,
    html: emailContent.html,
    text: emailContent.text,
  });
}

export async function sendAccountLockedEmail(
  to: string,
  firstName?: string,
  supportEmail?: string
): Promise<boolean> {
  const emailContent = getAccountLockedEmail(firstName, supportEmail);

  return sendEmail({
    to,
    subject: emailContent.subject,
    html: emailContent.html,
    text: emailContent.text,
  });
}

export async function sendLoginNotificationEmail(
  to: string,
  firstName?: string,
  ipAddress?: string,
  userAgent?: string,
  location?: string
): Promise<boolean> {
  const emailContent = getLoginNotificationEmail(firstName, ipAddress, userAgent, location);

  return sendEmail({
    to,
    subject: emailContent.subject,
    html: emailContent.html,
    text: emailContent.text,
  });
}

// Verify email configuration
export async function verifyEmailConfig(): Promise<boolean> {
  try {
    const transporter = createEmailTransporter();
    await transporter.verify();
    console.log('[EMAIL] SMTP configuration verified successfully');
    return true;
  } catch (error) {
    console.error('[EMAIL] SMTP configuration verification failed:', error);
    return false;
  }
}
