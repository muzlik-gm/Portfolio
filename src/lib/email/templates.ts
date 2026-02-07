// Base email template with modern styling
export function getEmailTemplate(content: string, preheader?: string): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  ${preheader ? `<meta name="description" content="${preheader}">` : ''}
  <title>Email</title>
  <!--[if mso]>
  <style type="text/css">
    body, table, td {font-family: Arial, Helvetica, sans-serif !important;}
  </style>
  <![endif]-->
</head>
<body style="margin: 0; padding: 0; background-color: #f4f4f7; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
  ${preheader ? `<div style="display: none; max-height: 0; overflow: hidden;">${preheader}</div>` : ''}
  
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #f4f4f7;">
    <tr>
      <td style="padding: 40px 20px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
          <!-- Header -->
          <tr>
            <td style="padding: 40px 40px 20px; text-align: center; border-bottom: 1px solid #e8e8e8;">
              <h1 style="margin: 0; font-size: 24px; font-weight: 600; color: #1a1a1a;">
                ${process.env.SMTP_FROM_NAME || 'Your App'}
              </h1>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 40px;">
              ${content}
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="padding: 30px 40px; background-color: #f9f9f9; border-top: 1px solid #e8e8e8; border-radius: 0 0 8px 8px;">
              <p style="margin: 0 0 10px; font-size: 12px; line-height: 18px; color: #666666; text-align: center;">
                This email was sent by ${process.env.SMTP_FROM_NAME || 'Your App'}
              </p>
              <p style="margin: 0; font-size: 12px; line-height: 18px; color: #999999; text-align: center;">
                If you didn't request this email, you can safely ignore it.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}

// Password Reset Email
export function getPasswordResetEmail(resetUrl: string, firstName?: string): { subject: string; html: string; text: string } {
  const greeting = firstName ? `Hi ${firstName}` : 'Hello';
  
  const content = `
    <h2 style="margin: 0 0 20px; font-size: 20px; font-weight: 600; color: #1a1a1a;">
      Reset Your Password
    </h2>
    <p style="margin: 0 0 20px; font-size: 16px; line-height: 24px; color: #4a4a4a;">
      ${greeting},
    </p>
    <p style="margin: 0 0 20px; font-size: 16px; line-height: 24px; color: #4a4a4a;">
      We received a request to reset your password. Click the button below to create a new password:
    </p>
    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
      <tr>
        <td style="text-align: center; padding: 10px 0 30px;">
          <a href="${resetUrl}" style="display: inline-block; padding: 14px 32px; background-color: #0070f3; color: #ffffff; text-decoration: none; border-radius: 6px; font-size: 16px; font-weight: 500;">
            Reset Password
          </a>
        </td>
      </tr>
    </table>
    <p style="margin: 0 0 20px; font-size: 14px; line-height: 22px; color: #666666;">
      Or copy and paste this link into your browser:
    </p>
    <p style="margin: 0 0 20px; font-size: 14px; line-height: 22px; color: #0070f3; word-break: break-all;">
      ${resetUrl}
    </p>
    <p style="margin: 0 0 10px; font-size: 14px; line-height: 22px; color: #666666;">
      <strong>This link will expire in 1 hour.</strong>
    </p>
    <p style="margin: 0; font-size: 14px; line-height: 22px; color: #666666;">
      If you didn't request a password reset, please ignore this email or contact support if you have concerns.
    </p>
  `;

  const textContent = `
${greeting},

We received a request to reset your password. Click the link below to create a new password:

${resetUrl}

This link will expire in 1 hour.

If you didn't request a password reset, please ignore this email or contact support if you have concerns.

---
This email was sent by ${process.env.SMTP_FROM_NAME || 'Your App'}
  `.trim();

  return {
    subject: 'Reset Your Password',
    html: getEmailTemplate(content, 'Reset your password - This link expires in 1 hour'),
    text: textContent,
  };
}

// Password Changed Confirmation Email
export function getPasswordChangedEmail(firstName?: string): { subject: string; html: string; text: string } {
  const greeting = firstName ? `Hi ${firstName}` : 'Hello';
  
  const content = `
    <h2 style="margin: 0 0 20px; font-size: 20px; font-weight: 600; color: #1a1a1a;">
      Password Changed Successfully
    </h2>
    <p style="margin: 0 0 20px; font-size: 16px; line-height: 24px; color: #4a4a4a;">
      ${greeting},
    </p>
    <p style="margin: 0 0 20px; font-size: 16px; line-height: 24px; color: #4a4a4a;">
      Your password has been changed successfully. You can now log in with your new password.
    </p>
    <div style="padding: 20px; background-color: #f0f9ff; border-left: 4px solid #0070f3; border-radius: 4px; margin: 20px 0;">
      <p style="margin: 0; font-size: 14px; line-height: 22px; color: #1a1a1a;">
        <strong>Security Tip:</strong> If you didn't make this change, please contact our support team immediately.
      </p>
    </div>
    <p style="margin: 0; font-size: 14px; line-height: 22px; color: #666666;">
      For your security, we recommend:
    </p>
    <ul style="margin: 10px 0 0; padding-left: 20px; font-size: 14px; line-height: 22px; color: #666666;">
      <li>Using a unique password for each account</li>
      <li>Enabling two-factor authentication when available</li>
      <li>Never sharing your password with anyone</li>
    </ul>
  `;

  const textContent = `
${greeting},

Your password has been changed successfully. You can now log in with your new password.

SECURITY TIP: If you didn't make this change, please contact our support team immediately.

For your security, we recommend:
- Using a unique password for each account
- Enabling two-factor authentication when available
- Never sharing your password with anyone

---
This email was sent by ${process.env.SMTP_FROM_NAME || 'Your App'}
  `.trim();

  return {
    subject: 'Password Changed Successfully',
    html: getEmailTemplate(content, 'Your password has been changed'),
    text: textContent,
  };
}

// Welcome Email
export function getWelcomeEmail(firstName?: string, loginUrl?: string): { subject: string; html: string; text: string } {
  const greeting = firstName ? `Hi ${firstName}` : 'Hello';
  const defaultLoginUrl = loginUrl || `${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/admin/login`;
  
  const content = `
    <h2 style="margin: 0 0 20px; font-size: 20px; font-weight: 600; color: #1a1a1a;">
      Welcome to ${process.env.SMTP_FROM_NAME || 'Your App'}!
    </h2>
    <p style="margin: 0 0 20px; font-size: 16px; line-height: 24px; color: #4a4a4a;">
      ${greeting},
    </p>
    <p style="margin: 0 0 20px; font-size: 16px; line-height: 24px; color: #4a4a4a;">
      Your account has been created successfully! We're excited to have you on board.
    </p>
    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
      <tr>
        <td style="text-align: center; padding: 10px 0 30px;">
          <a href="${defaultLoginUrl}" style="display: inline-block; padding: 14px 32px; background-color: #0070f3; color: #ffffff; text-decoration: none; border-radius: 6px; font-size: 16px; font-weight: 500;">
            Get Started
          </a>
        </td>
      </tr>
    </table>
    <p style="margin: 0 0 20px; font-size: 16px; line-height: 24px; color: #4a4a4a;">
      If you have any questions or need assistance, feel free to reach out to our support team.
    </p>
  `;

  const textContent = `
${greeting},

Welcome to ${process.env.SMTP_FROM_NAME || 'Your App'}!

Your account has been created successfully! We're excited to have you on board.

Get started: ${defaultLoginUrl}

If you have any questions or need assistance, feel free to reach out to our support team.

---
This email was sent by ${process.env.SMTP_FROM_NAME || 'Your App'}
  `.trim();

  return {
    subject: `Welcome to ${process.env.SMTP_FROM_NAME || 'Your App'}!`,
    html: getEmailTemplate(content, 'Welcome! Your account is ready'),
    text: textContent,
  };
}

// Account Locked Email
export function getAccountLockedEmail(firstName?: string, supportEmail?: string): { subject: string; html: string; text: string } {
  const greeting = firstName ? `Hi ${firstName}` : 'Hello';
  const support = supportEmail || process.env.SMTP_FROM_EMAIL || 'support@example.com';
  
  const content = `
    <h2 style="margin: 0 0 20px; font-size: 20px; font-weight: 600; color: #1a1a1a;">
      Account Security Alert
    </h2>
    <p style="margin: 0 0 20px; font-size: 16px; line-height: 24px; color: #4a4a4a;">
      ${greeting},
    </p>
    <div style="padding: 20px; background-color: #fff3cd; border-left: 4px solid #ffc107; border-radius: 4px; margin: 20px 0;">
      <p style="margin: 0; font-size: 16px; line-height: 24px; color: #1a1a1a;">
        <strong>Your account has been temporarily locked</strong> due to multiple failed login attempts.
      </p>
    </div>
    <p style="margin: 0 0 20px; font-size: 16px; line-height: 24px; color: #4a4a4a;">
      This is a security measure to protect your account. If this was you, you can reset your password to regain access.
    </p>
    <p style="margin: 0 0 20px; font-size: 16px; line-height: 24px; color: #4a4a4a;">
      If you didn't attempt to log in, please contact our support team immediately at <a href="mailto:${support}" style="color: #0070f3; text-decoration: none;">${support}</a>
    </p>
  `;

  const textContent = `
${greeting},

ACCOUNT SECURITY ALERT

Your account has been temporarily locked due to multiple failed login attempts.

This is a security measure to protect your account. If this was you, you can reset your password to regain access.

If you didn't attempt to log in, please contact our support team immediately at ${support}

---
This email was sent by ${process.env.SMTP_FROM_NAME || 'Your App'}
  `.trim();

  return {
    subject: 'Account Security Alert - Account Locked',
    html: getEmailTemplate(content, 'Your account has been locked for security'),
    text: textContent,
  };
}

// Login Notification Email
export function getLoginNotificationEmail(
  firstName?: string,
  ipAddress?: string,
  userAgent?: string,
  location?: string
): { subject: string; html: string; text: string } {
  const greeting = firstName ? `Hi ${firstName}` : 'Hello';
  const timestamp = new Date().toLocaleString('en-US', { 
    dateStyle: 'full', 
    timeStyle: 'short' 
  });
  
  const content = `
    <h2 style="margin: 0 0 20px; font-size: 20px; font-weight: 600; color: #1a1a1a;">
      New Login Detected
    </h2>
    <p style="margin: 0 0 20px; font-size: 16px; line-height: 24px; color: #4a4a4a;">
      ${greeting},
    </p>
    <p style="margin: 0 0 20px; font-size: 16px; line-height: 24px; color: #4a4a4a;">
      We detected a new login to your account. Here are the details:
    </p>
    <div style="padding: 20px; background-color: #f9f9f9; border-radius: 4px; margin: 20px 0;">
      <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
        <tr>
          <td style="padding: 8px 0; font-size: 14px; color: #666666; width: 120px;">
            <strong>Time:</strong>
          </td>
          <td style="padding: 8px 0; font-size: 14px; color: #1a1a1a;">
            ${timestamp}
          </td>
        </tr>
        ${ipAddress ? `
        <tr>
          <td style="padding: 8px 0; font-size: 14px; color: #666666;">
            <strong>IP Address:</strong>
          </td>
          <td style="padding: 8px 0; font-size: 14px; color: #1a1a1a;">
            ${ipAddress}
          </td>
        </tr>
        ` : ''}
        ${location ? `
        <tr>
          <td style="padding: 8px 0; font-size: 14px; color: #666666;">
            <strong>Location:</strong>
          </td>
          <td style="padding: 8px 0; font-size: 14px; color: #1a1a1a;">
            ${location}
          </td>
        </tr>
        ` : ''}
        ${userAgent ? `
        <tr>
          <td style="padding: 8px 0; font-size: 14px; color: #666666;">
            <strong>Device:</strong>
          </td>
          <td style="padding: 8px 0; font-size: 14px; color: #1a1a1a;">
            ${userAgent}
          </td>
        </tr>
        ` : ''}
      </table>
    </div>
    <div style="padding: 20px; background-color: #fff3cd; border-left: 4px solid #ffc107; border-radius: 4px; margin: 20px 0;">
      <p style="margin: 0; font-size: 14px; line-height: 22px; color: #1a1a1a;">
        <strong>Wasn't you?</strong> If you didn't log in, please reset your password immediately and contact support.
      </p>
    </div>
  `;

  const textContent = `
${greeting},

NEW LOGIN DETECTED

We detected a new login to your account. Here are the details:

Time: ${timestamp}
${ipAddress ? `IP Address: ${ipAddress}` : ''}
${location ? `Location: ${location}` : ''}
${userAgent ? `Device: ${userAgent}` : ''}

WASN'T YOU? If you didn't log in, please reset your password immediately and contact support.

---
This email was sent by ${process.env.SMTP_FROM_NAME || 'Your App'}
  `.trim();

  return {
    subject: 'New Login to Your Account',
    html: getEmailTemplate(content, 'New login detected on your account'),
    text: textContent,
  };
}
