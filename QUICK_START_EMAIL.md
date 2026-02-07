# Quick Start: Email System

Get your password reset and email notifications working in 5 minutes!

## Step 1: Choose Your Email Provider

### For Development (Gmail - Easiest)

1. Go to https://myaccount.google.com/apppasswords
2. Generate an App Password
3. Copy the 16-character password

### For Production (SendGrid - Recommended)

1. Sign up at https://sendgrid.com (free tier available)
2. Create an API Key
3. Verify your sender email

## Step 2: Configure Environment Variables

Add to your `.env` or `.env.local`:

```env
# Gmail Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-16-char-app-password
SMTP_FROM_NAME=Your App Name
SMTP_FROM_EMAIL=your-email@gmail.com
```

OR

```env
# SendGrid Configuration
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=apikey
SMTP_PASS=your-sendgrid-api-key
SMTP_FROM_NAME=Your App Name
SMTP_FROM_EMAIL=verified-email@yourdomain.com
```

## Step 3: Test Your Configuration

```bash
# Install dependencies (if not already done)
npm install

# Test email configuration
npx tsx scripts/test-email.ts your-email@example.com
```

You should see:
```
✅ SMTP connection successful!
✅ Test email sent successfully!
```

Check your inbox (and spam folder)!

## Step 4: Try the Password Reset Flow

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Go to http://localhost:3000/admin/forgot-password

3. Enter your email address

4. Check your email for the reset link

5. Click the link and set a new password

## That's It! 🎉

Your email system is now working. Here's what you can do:

### Available Email Types

```typescript
import { 
  sendPasswordResetEmail,
  sendPasswordChangedEmail,
  sendWelcomeEmail,
  sendAccountLockedEmail,
  sendLoginNotificationEmail 
} from '@/lib/email';

// Send password reset
await sendPasswordResetEmail('user@example.com', 'reset-token', 'John');

// Send welcome email
await sendWelcomeEmail('newuser@example.com', 'Jane');

// Send password changed confirmation
await sendPasswordChangedEmail('user@example.com', 'John');
```

### Test from Admin Panel

1. Login to admin panel: http://localhost:3000/admin/login
2. Go to: http://localhost:3000/api/admin/test-email
3. Send a test email to verify everything works

## Common Issues

### Emails Not Sending?

**Check your credentials:**
```bash
# Make sure these are set
echo $SMTP_USER
echo $SMTP_HOST
```

**Gmail users:** Make sure you're using an App Password, not your regular password!

**SendGrid users:** Make sure your sender email is verified!

### Emails Going to Spam?

For development, this is normal. For production:

1. Use a custom domain (not Gmail)
2. Set up SPF, DKIM, and DMARC records
3. See [EMAIL_SETUP.md](./EMAIL_SETUP.md) for details

### Token Expired?

Tokens expire after 1 hour. Just request a new reset link!

## Next Steps

- **Customize email templates**: Edit `src/lib/email/templates.ts`
- **Add more email types**: Follow the pattern in `templates.ts` and `service.ts`
- **Set up production email**: See [EMAIL_SETUP.md](./EMAIL_SETUP.md)
- **Configure DNS records**: For better deliverability (production only)

## Need Help?

- **Setup Guide**: [EMAIL_SETUP.md](./EMAIL_SETUP.md)
- **Implementation Details**: [PASSWORD_RESET_IMPLEMENTATION.md](./PASSWORD_RESET_IMPLEMENTATION.md)
- **Test Email**: `npx tsx scripts/test-email.ts your-email@example.com`

## Production Checklist

Before going live:

- [ ] Switch to production email service (SendGrid/AWS SES)
- [ ] Use custom domain for sending
- [ ] Set up SPF, DKIM, DMARC records
- [ ] Test spam score at https://www.mail-tester.com
- [ ] Enable HTTPS for reset links
- [ ] Add rate limiting
- [ ] Set up monitoring

---

**That's it!** You now have a fully functional email system with password reset. 🚀
