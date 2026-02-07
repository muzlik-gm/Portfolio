# Email System Setup Guide

This guide will help you set up the email system for password reset and other notifications.

## Features

✅ **Password Reset Flow**
- Secure token-based password reset
- 1-hour token expiration
- Email enumeration protection
- Strong password requirements

✅ **Email Templates**
- Password Reset Email
- Password Changed Confirmation
- Welcome Email
- Account Locked Alert
- Login Notification

✅ **Anti-Spam Measures**
- Proper email headers
- SPF/DKIM/DMARC support
- Professional HTML templates
- Plain text alternatives

## Quick Setup

### 1. Choose Your Email Provider

#### Option A: Gmail (Recommended for Development)

1. Enable 2-Factor Authentication on your Google Account
2. Generate an App Password:
   - Go to https://myaccount.google.com/apppasswords
   - Select "Mail" and your device
   - Copy the 16-character password

3. Add to `.env`:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-16-char-app-password
SMTP_FROM_NAME=Your App Name
SMTP_FROM_EMAIL=your-email@gmail.com
```

#### Option B: SendGrid (Recommended for Production)

1. Sign up at https://sendgrid.com
2. Create an API Key with "Mail Send" permissions
3. Verify your sender identity

4. Add to `.env`:
```env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=apikey
SMTP_PASS=your-sendgrid-api-key
SMTP_FROM_NAME=Your App Name
SMTP_FROM_EMAIL=verified-email@yourdomain.com
```

#### Option C: AWS SES (Best for Scale)

1. Set up AWS SES and verify your domain
2. Create SMTP credentials in AWS Console
3. Move out of sandbox mode for production

4. Add to `.env`:
```env
SMTP_HOST=email-smtp.us-east-1.amazonaws.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-aws-smtp-username
SMTP_PASS=your-aws-smtp-password
SMTP_FROM_NAME=Your App Name
SMTP_FROM_EMAIL=verified-email@yourdomain.com
```

#### Option D: Mailgun

1. Sign up at https://mailgun.com
2. Verify your domain
3. Get SMTP credentials from dashboard

4. Add to `.env`:
```env
SMTP_HOST=smtp.mailgun.org
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=postmaster@your-domain.com
SMTP_PASS=your-mailgun-password
SMTP_FROM_NAME=Your App Name
SMTP_FROM_EMAIL=noreply@your-domain.com
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and update with your SMTP credentials:

```bash
cp .env.example .env
```

### 3. Test Email Configuration

Create a test script or use the API endpoint:

```bash
curl -X POST http://localhost:3000/api/auth/forgot-password \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com"}'
```

## Avoiding Spam Folder

### 1. Domain Authentication (Critical for Production)

#### SPF Record
Add to your DNS:
```
TXT @ "v=spf1 include:_spf.google.com ~all"
```
(Replace with your provider's SPF record)

#### DKIM Record
Your email provider will give you DKIM keys to add to DNS.

#### DMARC Record
Add to your DNS:
```
TXT _dmarc "v=DMARC1; p=quarantine; rua=mailto:dmarc@yourdomain.com"
```

### 2. Best Practices

✅ **Use a Custom Domain**
- Avoid free email providers for sending
- Use a professional domain (e.g., noreply@yourdomain.com)

✅ **Warm Up Your Domain**
- Start with low volume
- Gradually increase sending rate
- Monitor bounce rates

✅ **Content Best Practices**
- Include plain text version
- Avoid spam trigger words
- Include unsubscribe link (for marketing emails)
- Use proper HTML structure
- Include physical address (for marketing emails)

✅ **Technical Setup**
- Set up reverse DNS (PTR record)
- Use consistent "From" address
- Include proper email headers
- Monitor sender reputation

### 3. Testing Tools

- **Mail Tester**: https://www.mail-tester.com
- **MXToolbox**: https://mxtoolbox.com/SuperTool.aspx
- **Google Postmaster**: https://postmaster.google.com

## API Endpoints

### Forgot Password
```
POST /api/auth/forgot-password
Content-Type: application/json

{
  "email": "user@example.com"
}
```

### Reset Password
```
POST /api/auth/reset-password
Content-Type: application/json

{
  "token": "reset-token-from-email",
  "password": "NewPassword123!",
  "confirmPassword": "NewPassword123!"
}
```

## Frontend Pages

- **Forgot Password**: `/admin/forgot-password`
- **Reset Password**: `/admin/reset-password?token=xxx`
- **Login**: `/admin/login` (includes "Forgot Password?" link)

## Email Templates

All email templates are located in `src/lib/email/templates.ts`:

1. **Password Reset Email**
   - Includes reset button and link
   - 1-hour expiration notice
   - Security tips

2. **Password Changed Email**
   - Confirmation of password change
   - Security alert if not initiated by user
   - Best practices

3. **Welcome Email**
   - Sent when new user is created
   - Getting started information

4. **Account Locked Email**
   - Sent after multiple failed login attempts
   - Instructions to unlock

5. **Login Notification Email**
   - Sent on new device/location login
   - Includes IP, location, device info

## Customization

### Modify Email Templates

Edit `src/lib/email/templates.ts` to customize:
- Email styling
- Content
- Branding
- Colors

### Add New Email Types

1. Create template function in `templates.ts`
2. Add service function in `service.ts`
3. Call from your API routes

Example:
```typescript
// In templates.ts
export function getCustomEmail(name: string): { subject: string; html: string; text: string } {
  // Your template
}

// In service.ts
export async function sendCustomEmail(to: string, name: string): Promise<boolean> {
  const emailContent = getCustomEmail(name);
  return sendEmail({ to, ...emailContent });
}
```

## Security Features

✅ **Token Security**
- Cryptographically secure random tokens
- SHA-256 hashing before storage
- 1-hour expiration
- Single-use tokens

✅ **Email Enumeration Protection**
- Same response for existing/non-existing emails
- Prevents user discovery attacks

✅ **Password Requirements**
- Minimum 8 characters
- Uppercase and lowercase letters
- Numbers and special characters
- Real-time validation feedback

✅ **Rate Limiting** (Recommended)
Consider adding rate limiting to prevent abuse:
```typescript
// Example with express-rate-limit
import rateLimit from 'express-rate-limit';

const forgotPasswordLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 3, // 3 requests per window
  message: 'Too many password reset attempts, please try again later'
});
```

## Monitoring

### Log Important Events
```typescript
console.log('[EMAIL] Password reset requested for:', email);
console.log('[EMAIL] Reset email sent successfully');
console.log('[EMAIL] Password changed for user:', userId);
```

### Track Metrics
- Email delivery rate
- Open rate (if using tracking pixels)
- Click-through rate on reset links
- Failed delivery attempts
- Bounce rate

## Troubleshooting

### Emails Not Sending

1. **Check SMTP credentials**
   ```bash
   # Test connection
   telnet smtp.gmail.com 587
   ```

2. **Verify environment variables**
   ```typescript
   console.log('SMTP_USER:', process.env.SMTP_USER);
   console.log('SMTP_HOST:', process.env.SMTP_HOST);
   ```

3. **Check firewall/network**
   - Ensure port 587 or 465 is open
   - Check if ISP blocks SMTP

### Emails Going to Spam

1. **Check spam score**: https://www.mail-tester.com
2. **Verify DNS records** (SPF, DKIM, DMARC)
3. **Review email content** for spam triggers
4. **Check sender reputation**
5. **Ensure proper authentication**

### Token Expired Errors

- Tokens expire after 1 hour
- User must request new reset link
- Check server time is correct

## Production Checklist

- [ ] Use custom domain for sending
- [ ] Set up SPF, DKIM, DMARC records
- [ ] Use production email service (SendGrid, AWS SES, etc.)
- [ ] Enable HTTPS for reset links
- [ ] Add rate limiting
- [ ] Set up email monitoring
- [ ] Test all email templates
- [ ] Verify spam score < 5
- [ ] Add error tracking (Sentry, etc.)
- [ ] Set up email logs/analytics
- [ ] Test on multiple email clients
- [ ] Add email queue for reliability (optional)

## Support

For issues or questions:
1. Check logs in console
2. Test with mail-tester.com
3. Verify SMTP credentials
4. Check email provider documentation

## Additional Resources

- [Nodemailer Documentation](https://nodemailer.com)
- [Email Best Practices](https://sendgrid.com/blog/email-best-practices/)
- [SPF/DKIM/DMARC Guide](https://www.cloudflare.com/learning/email-security/dmarc-dkim-spf/)
- [Gmail SMTP Guide](https://support.google.com/mail/answer/7126229)
