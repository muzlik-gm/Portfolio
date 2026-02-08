# Private Admin Panel - Setup Guide

## Overview

This portfolio uses a **private admin panel** architecture. This guide will help you set up and secure your admin access.

## 🚀 Quick Setup (5 Minutes)

### Step 1: Configure Secrets

Add to your `.env` or `.env.local`:

```env
# JWT Secret (for authentication tokens)
JWT_SECRET=your-super-secret-jwt-key-min-32-characters

# Password Reset Secret (for recovery access)
PASSWORD_RESET_SECRET=your-password-reset-secret-key-min-32-characters

# Database
MONGODB_URI=your-mongodb-connection-string

# Email (for password reset)
SMTP_HOST=smtp.gmail.com
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

**Generate Strong Secrets**:
```bash
# On Linux/Mac
openssl rand -base64 32

# On Windows (PowerShell)
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))

# Or use online generator
# https://www.random.org/strings/
```

### Step 2: Create Admin User

Run the registration script or use the API:

```bash
# Using curl
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "your-email@example.com",
    "password": "YourSecurePassword123!",
    "firstName": "Your",
    "lastName": "Name",
    "role": "admin"
  }'
```

Or create directly in MongoDB:

```javascript
// In MongoDB shell or Compass
db.users.insertOne({
  email: "your-email@example.com",
  password: "$2a$12$...", // Use bcrypt to hash
  role: "admin",
  permissions: ["read", "write", "delete", "publish", "manage_users"],
  firstName: "Your",
  lastName: "Name",
  isActive: true,
  createdAt: new Date(),
  updatedAt: new Date()
});
```

### Step 3: Test Login

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Visit: `http://localhost:3000/admin/login`

3. Enter your credentials

4. You should be redirected to `/admin/dashboard`

### Step 4: Save Recovery URL

**Important**: Save this URL securely!

```
https://yourdomain.com/admin/recovery?key=YOUR_PASSWORD_RESET_SECRET
```

This is your **only way** to recover access if you forget your password.

**Where to save it**:
- Password manager (recommended)
- Encrypted note
- Secure document
- **NOT** in public documentation or git

## 🔒 Security Best Practices

### 1. Strong Secrets

**JWT_SECRET**:
- Minimum 32 characters
- Random alphanumeric + special characters
- Different for dev/staging/production
- Never commit to git

**PASSWORD_RESET_SECRET**:
- Minimum 32 characters
- Random alphanumeric + special characters
- Share only with authorized admins
- Change periodically

### 2. Strong Password

Your admin password should:
- Be at least 12 characters (8 minimum enforced)
- Include uppercase and lowercase letters
- Include numbers and special characters
- Be unique (not used elsewhere)
- Be stored in a password manager

### 3. Email Security

**For Development** (Gmail):
1. Enable 2FA on your Google account
2. Generate App Password: https://myaccount.google.com/apppasswords
3. Use App Password in `SMTP_PASS`

**For Production** (SendGrid/AWS SES):
1. Use a transactional email service
2. Verify your domain
3. Set up SPF/DKIM/DMARC records
4. Monitor deliverability

### 4. HTTPS in Production

**Always use HTTPS** in production:
```env
# Production .env
NEXTAUTH_URL=https://yourdomain.com
```

This ensures:
- Secure cookie transmission
- Encrypted data transfer
- Protection against MITM attacks

## 🔑 Password Recovery

### If You Forget Your Password

1. **Access Recovery Page**:
   ```
   https://yourdomain.com/admin/recovery?key=YOUR_SECRET
   ```

2. **Enter Your Email**:
   - Use the email associated with your admin account

3. **Check Your Email**:
   - Look for "Password Reset Request" email
   - Check spam folder if not in inbox

4. **Click Reset Link**:
   - Link expires in 1 hour
   - Opens `/admin/reset-password?token=xxx`

5. **Set New Password**:
   - Must meet password requirements
   - Real-time validation feedback

6. **Confirmation**:
   - You'll receive a "Password Updated" email
   - Can now login with new password

### If You Lose Recovery URL

**Option 1: Check Your Password Manager**
- If you saved it there

**Option 2: Check Environment Variables**
```bash
# On your server
echo $PASSWORD_RESET_SECRET
```

**Option 3: Database Direct Access**
```javascript
// In MongoDB, update password directly
const bcrypt = require('bcryptjs');
const newPassword = await bcrypt.hash('YourNewPassword123!', 12);

db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { password: newPassword } }
);
```

**Option 4: Create New Admin User**
- Use the registration API
- Or insert directly in database

## 🎨 Admin Panel Features

### Dashboard
- Overview of content
- Recent activity
- Quick actions

### Blog Management
- Create/edit/delete posts
- Draft management
- SEO settings

### Project Management
- Add/edit/delete projects
- Image uploads
- Project details

### Messages
- View contact form submissions
- Mark as read/unread
- Delete messages

### Analytics
- Visitor statistics
- Page views
- Performance metrics

### Settings
- Profile management
- Email configuration
- Site settings

## 🚫 What's NOT Included

This is a **private admin panel** for a personal portfolio. It does NOT include:

- ❌ Public user registration
- ❌ Public "Forgot Password" link
- ❌ User management UI (for multiple users)
- ❌ Role-based access control UI
- ❌ Social login
- ❌ Two-factor authentication (yet)
- ❌ Admin user invitations

These features are intentionally omitted to maintain privacy and simplicity.

## 🔧 Customization

### Change Token Expiration

```typescript
// src/lib/auth.ts
.setExpirationTime('24h') // Change to '7d', '30d', etc.
```

### Change Password Requirements

```typescript
// src/app/api/auth/reset-password/route.ts
const resetPasswordSchema = z.object({
  password: z.string()
    .min(12, 'Password must be at least 12 characters') // Change minimum
    // Add/remove requirements
});
```

### Add Additional Admin Users

```bash
# Use the registration API
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "another-admin@example.com",
    "password": "SecurePassword123!",
    "role": "admin"
  }'
```

## 📊 Monitoring

### Check Failed Login Attempts

```bash
# Check server logs
grep "Login failed" logs/app.log

# Or in your monitoring tool
```

### Monitor Password Reset Requests

```bash
# Check server logs
grep "FORGOT PASSWORD" logs/app.log
grep "RESET PASSWORD" logs/app.log
```

### Review Access Logs

```bash
# Check who accessed admin routes
grep "/admin" logs/access.log
```

## 🐛 Troubleshooting

### Can't Login

**Check**:
1. Email is correct (case-sensitive)
2. Password is correct
3. Account is active (`isActive: true` in database)
4. JWT_SECRET is set correctly
5. No browser cookie issues (try incognito)

**Solution**:
```bash
# Check user in database
db.users.findOne({ email: "your-email@example.com" })

# Verify isActive is true
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { isActive: true } }
)
```

### Recovery Page Shows "Access Denied"

**Check**:
1. Secret key in URL matches `PASSWORD_RESET_SECRET`
2. Environment variable is set
3. No typos in URL

**Solution**:
```bash
# Check environment variable
echo $PASSWORD_RESET_SECRET

# Or in .env file
cat .env | grep PASSWORD_RESET_SECRET
```

### Reset Email Not Arriving

**Check**:
1. SMTP credentials are correct
2. Email is not in spam folder
3. Email service is working

**Solution**:
```bash
# Test email configuration
npx tsx scripts/test-email.ts your-email@example.com

# Check server logs
grep "EMAIL" logs/app.log
```

### Token Expired

**Issue**: Reset link expired (1 hour limit)

**Solution**: Request a new reset link from recovery page

## 📚 Additional Resources

- [PRIVATE_ADMIN_ARCHITECTURE.md](./PRIVATE_ADMIN_ARCHITECTURE.md) - Architecture details
- [EMAIL_SETUP.md](./EMAIL_SETUP.md) - Email configuration
- [PASSWORD_RESET_IMPLEMENTATION.md](./PASSWORD_RESET_IMPLEMENTATION.md) - Technical details

## ✅ Setup Checklist

- [ ] Set JWT_SECRET (32+ characters)
- [ ] Set PASSWORD_RESET_SECRET (32+ characters)
- [ ] Configure SMTP credentials
- [ ] Create admin user
- [ ] Test login
- [ ] Save recovery URL securely
- [ ] Test password reset flow
- [ ] Enable HTTPS in production
- [ ] Set up monitoring
- [ ] Document admin credentials (securely)

## 🎉 You're Ready!

Your private admin panel is now set up and secured. Remember:

1. **Keep secrets secret** (never commit to git)
2. **Save recovery URL** (in password manager)
3. **Use strong passwords** (12+ characters)
4. **Enable HTTPS** (in production)
5. **Monitor access** (check logs regularly)

---

**Need Help?** Check [PRIVATE_ADMIN_ARCHITECTURE.md](./PRIVATE_ADMIN_ARCHITECTURE.md) for detailed architecture information.
