# Password Reset System - Implementation Details

## Overview

A complete, production-ready password reset system with email notifications, built with security best practices and anti-spam measures.

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Password Reset Flow                      │
└─────────────────────────────────────────────────────────────┘

1. User Request
   └─> /admin/forgot-password (Frontend)
       └─> POST /api/auth/forgot-password
           ├─> Validate email
           ├─> Generate secure token (crypto.randomBytes)
           ├─> Hash token (SHA-256)
           ├─> Store in database with expiration
           └─> Send email with unhashed token

2. Email Delivery
   └─> SMTP Service (Gmail/SendGrid/AWS SES)
       ├─> Professional HTML template
       ├─> Plain text alternative
       ├─> Anti-spam headers
       └─> Reset link with token

3. Password Reset
   └─> /admin/reset-password?token=xxx (Frontend)
       └─> POST /api/auth/reset-password
           ├─> Hash received token
           ├─> Find user with matching hash
           ├─> Verify token not expired
           ├─> Validate new password
           ├─> Update password (hashed)
           ├─> Clear reset token
           └─> Send confirmation email
```

## Security Features

### 1. Token Security
- **Cryptographically Secure**: Uses `crypto.randomBytes(32)` for 256-bit entropy
- **Hashed Storage**: Tokens are SHA-256 hashed before database storage
- **Time-Limited**: 1-hour expiration (configurable)
- **Single-Use**: Tokens are cleared after successful reset
- **No Reuse**: Old tokens become invalid after password change

### 2. Email Enumeration Protection
```typescript
// Always returns success, even if email doesn't exist
// Prevents attackers from discovering valid email addresses
if (user) {
  // Send email
} else {
  // Silent fail
}
return "If an account exists, email has been sent"
```

### 3. Password Requirements
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character
- Real-time validation feedback

### 4. Account Security
- Failed login attempt tracking
- Account locking after multiple failures
- Password change notifications
- Login notifications (optional)

## File Structure

```
src/
├── lib/
│   ├── email/
│   │   ├── config.ts          # SMTP configuration
│   │   ├── service.ts         # Email sending functions
│   │   ├── templates.ts       # HTML email templates
│   │   └── index.ts           # Exports
│   └── models/
│       └── User.ts            # Updated with reset fields
│
├── app/
│   ├── admin/
│   │   ├── forgot-password/
│   │   │   └── page.tsx       # Forgot password form
│   │   ├── reset-password/
│   │   │   └── page.tsx       # Reset password form
│   │   └── login/
│   │       └── page.tsx       # Updated with forgot link
│   │
│   └── api/
│       ├── auth/
│       │   ├── forgot-password/
│       │   │   └── route.ts   # Generate reset token
│       │   └── reset-password/
│       │       └── route.ts   # Process password reset
│       └── admin/
│           └── test-email/
│               └── route.ts   # Test email configuration
```

## Database Schema Updates

```typescript
// Added to User model
interface IUser {
  // ... existing fields
  resetPasswordToken?: string;      // SHA-256 hashed token
  resetPasswordExpires?: Date;      // Token expiration time
  failedLoginAttempts?: number;     // Track failed logins
  lockUntil?: Date;                 // Account lock expiration
}
```

## Email Templates

### 1. Password Reset Email
- Clear call-to-action button
- Backup text link
- Expiration warning
- Security tips
- Professional design

### 2. Password Changed Email
- Confirmation message
- Security alert
- Best practices
- Support contact

### 3. Welcome Email
- Greeting
- Getting started info
- Login link

### 4. Account Locked Email
- Security alert
- Unlock instructions
- Support contact

### 5. Login Notification Email
- Login details (time, IP, device)
- Security warning
- Action steps if suspicious

## Anti-Spam Measures

### Email Headers
```typescript
headers: {
  'X-Priority': '1',
  'X-MSMail-Priority': 'High',
  'Importance': 'high',
  'X-Mailer': 'Nodemailer',
}
```

### Message ID
```typescript
messageId: `<${Date.now()}.${random}@yourdomain.com>`
```

### Content Best Practices
- ✅ Professional HTML structure
- ✅ Plain text alternative
- ✅ Proper DOCTYPE and meta tags
- ✅ Responsive design
- ✅ No spam trigger words
- ✅ Clear sender identity
- ✅ Preheader text for preview

### DNS Configuration (Production)
```
SPF:   v=spf1 include:_spf.google.com ~all
DKIM:  (Provided by email service)
DMARC: v=DMARC1; p=quarantine; rua=mailto:dmarc@yourdomain.com
```

## API Endpoints

### POST /api/auth/forgot-password
**Request:**
```json
{
  "email": "user@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "message": "If an account exists with that email, a password reset link has been sent."
  }
}
```

### POST /api/auth/reset-password
**Request:**
```json
{
  "token": "abc123...",
  "password": "NewPassword123!",
  "confirmPassword": "NewPassword123!"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "message": "Password has been reset successfully. You can now log in with your new password."
  }
}
```

### GET /api/admin/test-email
**Response:**
```json
{
  "success": true,
  "data": {
    "configured": true,
    "valid": true,
    "message": "Email configuration is valid and ready to use.",
    "config": {
      "host": "smtp.gmail.com",
      "port": "587",
      "secure": false,
      "user": "your-email@gmail.com",
      "fromName": "Your App",
      "fromEmail": "your-email@gmail.com"
    }
  }
}
```

### POST /api/admin/test-email
**Request:**
```json
{
  "to": "test@example.com",
  "type": "test"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "message": "Test email sent successfully! Check your inbox."
  }
}
```

## Frontend Components

### Forgot Password Page
- Email input with validation
- Loading states
- Success message
- Error handling
- Link back to login

### Reset Password Page
- Token validation
- Password strength indicator
- Real-time requirement checking
- Confirm password matching
- Success redirect to login

### Login Page Updates
- "Forgot Password?" link
- Smooth navigation

## Usage Examples

### Send Password Reset Email
```typescript
import { sendPasswordResetEmail } from '@/lib/email';

const token = crypto.randomBytes(32).toString('hex');
await sendPasswordResetEmail(
  'user@example.com',
  token,
  'John' // optional first name
);
```

### Send Welcome Email
```typescript
import { sendWelcomeEmail } from '@/lib/email';

await sendWelcomeEmail(
  'newuser@example.com',
  'Jane',
  'https://yourapp.com/login'
);
```

### Send Password Changed Email
```typescript
import { sendPasswordChangedEmail } from '@/lib/email';

await sendPasswordChangedEmail(
  'user@example.com',
  'John'
);
```

## Testing

### 1. Test Email Configuration
```bash
# Check configuration
curl http://localhost:3000/api/admin/test-email \
  -H "Cookie: adminToken=your-token"

# Send test email
curl -X POST http://localhost:3000/api/admin/test-email \
  -H "Content-Type: application/json" \
  -H "Cookie: adminToken=your-token" \
  -d '{"to":"test@example.com","type":"test"}'
```

### 2. Test Password Reset Flow
```bash
# Request reset
curl -X POST http://localhost:3000/api/auth/forgot-password \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com"}'

# Reset password (get token from email)
curl -X POST http://localhost:3000/api/auth/reset-password \
  -H "Content-Type: application/json" \
  -d '{
    "token":"token-from-email",
    "password":"NewPassword123!",
    "confirmPassword":"NewPassword123!"
  }'
```

### 3. Test Spam Score
1. Send test email to your address
2. Forward to check@mail-tester.com
3. Visit https://www.mail-tester.com
4. Check your score (aim for 10/10)

## Error Handling

### Common Errors

**Invalid Token:**
```json
{
  "success": false,
  "error": {
    "message": "Password reset token is invalid or has expired",
    "code": "AUTHENTICATION_ERROR"
  }
}
```

**Weak Password:**
```json
{
  "success": false,
  "error": {
    "message": "Password must contain at least one uppercase letter",
    "code": "VALIDATION_ERROR"
  }
}
```

**Email Not Configured:**
```json
{
  "success": false,
  "error": {
    "message": "SMTP credentials not configured",
    "code": "CONFIGURATION_ERROR"
  }
}
```

## Performance Considerations

### Email Sending
- Non-blocking: Email sending doesn't block API response
- Async/await with error catching
- Logs failures without breaking flow

### Database Queries
- Indexed email field for fast lookups
- Single query for token validation
- Atomic updates with save()

### Token Generation
- Cryptographically secure random bytes
- Fast SHA-256 hashing
- No external API calls

## Monitoring & Logging

### Important Events to Log
```typescript
console.log('[EMAIL] Password reset requested for:', email);
console.log('[EMAIL] Reset email sent successfully');
console.log('[EMAIL] Password changed for user:', userId);
console.log('[EMAIL] Failed to send email:', error);
```

### Metrics to Track
- Password reset requests per day
- Email delivery success rate
- Token expiration rate
- Failed reset attempts
- Average time to reset

## Customization

### Change Token Expiration
```typescript
// In forgot-password/route.ts
const tokenExpiration = new Date(Date.now() + 2 * 60 * 60 * 1000); // 2 hours
```

### Customize Email Templates
Edit `src/lib/email/templates.ts`:
```typescript
export function getPasswordResetEmail(resetUrl: string, firstName?: string) {
  // Customize HTML and text content
  // Change colors, styling, branding
  // Add your logo
}
```

### Add Rate Limiting
```typescript
// Example with simple in-memory store
const resetAttempts = new Map();

export async function POST(request: NextRequest) {
  const ip = request.ip || 'unknown';
  const attempts = resetAttempts.get(ip) || 0;
  
  if (attempts > 3) {
    return NextResponse.json({
      success: false,
      error: { message: 'Too many attempts. Try again later.' }
    }, { status: 429 });
  }
  
  resetAttempts.set(ip, attempts + 1);
  // ... rest of logic
}
```

## Production Deployment

### Environment Variables
```env
# Required
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=apikey
SMTP_PASS=your-sendgrid-api-key
SMTP_FROM_NAME=Your App Name
SMTP_FROM_EMAIL=noreply@yourdomain.com

# Optional
NEXTAUTH_URL=https://yourdomain.com
```

### DNS Records
1. Add SPF record
2. Add DKIM record (from email provider)
3. Add DMARC record
4. Verify with MXToolbox

### Security Checklist
- [ ] Use HTTPS for all reset links
- [ ] Enable rate limiting
- [ ] Monitor failed attempts
- [ ] Set up error tracking
- [ ] Use production email service
- [ ] Verify DNS records
- [ ] Test spam score
- [ ] Enable logging
- [ ] Set up alerts for failures

## Troubleshooting

### Emails Not Arriving
1. Check spam folder
2. Verify SMTP credentials
3. Check server logs
4. Test with mail-tester.com
5. Verify DNS records

### Token Expired Errors
1. Check server time is correct
2. Verify token expiration setting
3. Ensure user clicks link quickly

### Spam Folder Issues
1. Set up SPF/DKIM/DMARC
2. Use custom domain
3. Improve email content
4. Check sender reputation

## Support & Resources

- [Nodemailer Docs](https://nodemailer.com)
- [Email Best Practices](https://sendgrid.com/blog/email-best-practices/)
- [Mail Tester](https://www.mail-tester.com)
- [MXToolbox](https://mxtoolbox.com)
