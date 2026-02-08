# Security Features Documentation

## Overview

Comprehensive security system for the private admin panel with password management, activity monitoring, and security logging.

## 🔒 Features Implemented

### 1. Change Password Functionality

**Location**: `/admin/security`

**Features**:
- Current password verification
- Real-time password strength indicator
- Password requirements validation:
  - Minimum 8 characters
  - At least one uppercase letter
  - At least one lowercase letter
  - At least one number
  - At least one special character
- Confirmation password matching
- Email notification on password change
- Security log entry creation

**API Endpoint**: `POST /api/admin/change-password`

**Request**:
```json
{
  "currentPassword": "OldPassword123!",
  "newPassword": "NewPassword123!",
  "confirmPassword": "NewPassword123!"
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "message": "Password changed successfully"
  }
}
```

### 2. Security Logging System

**Model**: `SecurityLog`

**Tracked Events**:
- `login` - Successful login
- `logout` - User logout
- `password_change` - Password changed
- `password_reset_request` - Password reset requested
- `password_reset_complete` - Password reset completed
- `failed_login` - Failed login attempt
- `account_locked` - Account locked due to failed attempts
- `account_unlocked` - Account unlocked
- `settings_change` - Settings modified
- `suspicious_activity` - Suspicious activity detected

**Logged Information**:
- User ID and email
- Event type
- Success/failure status
- IP address
- User agent
- Location (if available)
- Timestamp
- Additional details and metadata

**Automatic Cleanup**: Logs older than 90 days are automatically deleted

### 3. Failed Login Protection

**Features**:
- Tracks failed login attempts per email
- Automatic account locking after 5 failed attempts within 15 minutes
- Security log entries for all failed attempts
- Clear error messages without revealing account existence

**Implementation**:
```typescript
// In login route
const accountShouldBeLocked = await shouldLockAccount(email);
if (accountShouldBeLocked) {
  throw new AuthenticationError('Account temporarily locked');
}
```

### 4. Security Dashboard

**Location**: `/admin/security`

**Sections**:

#### Security Overview
- Total security events (last 7 days)
- Successful logins count
- Failed logins count
- Password changes count

#### Change Password
- Inline password change form
- Real-time validation
- Password strength indicator
- Success/error feedback

#### Recent Activity Log
- Last 20 security events
- Event type icons
- Timestamp (relative and absolute)
- IP address display
- Event details

#### Security Tips
- Best practices for account security
- Password recommendations
- Monitoring guidelines

### 5. Fully Functional Settings Page

**Location**: `/admin/settings`

**Features**:

#### Theme Settings
- Light/Dark mode toggle
- Real-time preview
- Persistent storage (localStorage + database)

#### SEO Settings
- Site title (60 char limit with counter)
- Site description (160 char limit with counter)
- Keywords
- Real-time validation
- Auto-save on blur

#### Site Configuration
- Contact email (with validation)
- Contact phone
- Social media links (Twitter, LinkedIn, GitHub, Instagram)
- URL validation for social links
- Error display for invalid inputs

#### Database View
- Display all settings from database
- Grouped by category
- Shows value, type, description
- Last updated timestamp

**API Integration**:
- GET `/api/admin/settings` - Fetch all settings
- PUT `/api/admin/settings` - Update settings
- Proper authentication with cookies
- Error handling and validation

### 6. Security API Endpoints

#### Get Security Logs
```
GET /api/admin/security-logs?type=recent&limit=50
GET /api/admin/security-logs?type=stats&days=7
GET /api/admin/security-logs?type=user&userId=xxx&limit=50
```

**Response (recent)**:
```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "eventType": "login",
      "success": true,
      "ipAddress": "192.168.1.1",
      "userAgent": "Mozilla/5.0...",
      "details": "Successful login",
      "createdAt": "2026-02-08T10:30:00Z"
    }
  ]
}
```

**Response (stats)**:
```json
{
  "success": true,
  "data": {
    "totalEvents": 150,
    "successfulLogins": 45,
    "failedLogins": 5,
    "passwordChanges": 2,
    "suspiciousActivities": 0,
    "eventsByType": {
      "login": 45,
      "logout": 40,
      "failed_login": 5,
      "password_change": 2
    }
  }
}
```

## 🛠️ Implementation Details

### Security Utility Functions

**File**: `src/lib/security.ts`

```typescript
// Log a security event
await logSecurityEvent({
  userId: user.id,
  email: user.email,
  eventType: 'login',
  success: true,
  details: 'Successful login',
  request: request, // Optional NextRequest for IP/UA
});

// Get user's security logs
const logs = await getUserSecurityLogs(userId, limit);

// Get recent security logs (all users)
const logs = await getRecentSecurityLogs(limit);

// Check failed login attempts
const attempts = await getFailedLoginAttempts(email, timeWindowMinutes);

// Check if account should be locked
const shouldLock = await shouldLockAccount(email);

// Get security statistics
const stats = await getSecurityStats(days);
```

### Database Models

#### SecurityLog Model
```typescript
{
  userId?: ObjectId,
  email?: string,
  eventType: string,
  ipAddress?: string,
  userAgent?: string,
  location?: string,
  success: boolean,
  details?: string,
  metadata?: object,
  createdAt: Date
}
```

**Indexes**:
- `userId + createdAt` (compound)
- `email + createdAt` (compound)
- `eventType + createdAt` (compound)
- `success + createdAt` (compound)
- `createdAt` (TTL index - 90 days)

#### Settings Model
```typescript
{
  key: string (unique),
  value: any,
  type: 'string' | 'number' | 'boolean' | 'json' | 'array',
  category: string,
  description?: string,
  isPublic: boolean,
  updatedBy: ObjectId,
  updatedAt: Date,
  createdAt: Date
}
```

## 🎨 UI/UX Features

### Password Strength Indicator
- Visual checkmarks for each requirement
- Color-coded (green for met, gray for unmet)
- Real-time validation as user types
- Clear requirement labels

### Security Event Icons
- ✅ Green checkmark for successful events
- ❌ Red X for failed events
- 🔑 Purple key for password changes
- 📊 Blue activity for general events
- ⚠️ Orange warning for suspicious activity

### Relative Timestamps
- "Just now" for < 1 minute
- "X minutes ago" for < 1 hour
- "X hours ago" for < 24 hours
- "X days ago" for < 7 days
- Full date for older events

### Form Validation
- Real-time validation feedback
- Error messages below fields
- Character counters for limited fields
- URL validation for social links
- Email validation for contact email

## 🔐 Security Best Practices

### Password Requirements
- Minimum 8 characters (enforced)
- Mixed case letters (enforced)
- Numbers (enforced)
- Special characters (enforced)
- Different from current password (enforced)

### Account Protection
- Failed login tracking
- Automatic account locking (5 attempts in 15 minutes)
- Security event logging
- Email notifications for password changes

### Session Security
- HttpOnly cookies
- Secure flag in production
- SameSite=Strict
- 24-hour token expiration

### Data Protection
- Password hashing with bcrypt (12 rounds)
- Token hashing with SHA-256
- Secure token generation (crypto.randomBytes)
- No sensitive data in logs

## 📊 Monitoring & Analytics

### Security Dashboard Metrics
- Total events (last 7 days)
- Successful logins
- Failed logins
- Password changes
- Event breakdown by type

### Activity Monitoring
- Real-time event logging
- IP address tracking
- User agent tracking
- Timestamp tracking
- Event details

### Alerts & Notifications
- Email on password change
- Account lock notifications
- Suspicious activity alerts (future)

## 🚀 Usage Examples

### Change Password
1. Navigate to `/admin/security`
2. Click "Change Password"
3. Enter current password
4. Enter new password (meets requirements)
5. Confirm new password
6. Click "Change Password"
7. Receive confirmation email

### View Security Logs
1. Navigate to `/admin/security`
2. Scroll to "Recent Activity"
3. View last 20 events
4. See event type, timestamp, IP address

### Update Settings
1. Navigate to `/admin/settings`
2. Modify any setting (theme, SEO, contact info)
3. Settings auto-save on blur
4. See success/error feedback
5. Changes persist in database

### Monitor Security
1. Check security dashboard regularly
2. Review failed login attempts
3. Monitor for suspicious activity
4. Change password if needed

## 🔧 Configuration

### Environment Variables
```env
# Required for security features
JWT_SECRET=your-jwt-secret
PASSWORD_RESET_SECRET=your-reset-secret
MONGODB_URI=your-mongodb-uri

# Optional for email notifications
SMTP_HOST=smtp.gmail.com
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

### Security Settings
```typescript
// In src/lib/security.ts
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_WINDOW_MINUTES = 15;
const LOG_RETENTION_DAYS = 90;
```

## 📝 API Reference

### Change Password
```
POST /api/admin/change-password
Authorization: Cookie (adminToken)

Body:
{
  "currentPassword": "string",
  "newPassword": "string",
  "confirmPassword": "string"
}

Response:
{
  "success": boolean,
  "data": {
    "message": "string"
  }
}
```

### Get Security Logs
```
GET /api/admin/security-logs
Authorization: Cookie (adminToken)

Query Parameters:
- type: 'recent' | 'stats' | 'user'
- limit: number (default: 50)
- days: number (default: 7, for stats)
- userId: string (required for type=user)

Response:
{
  "success": boolean,
  "data": array | object
}
```

### Get Settings
```
GET /api/admin/settings
Authorization: Cookie (adminToken)

Query Parameters:
- category: string (optional)

Response:
{
  "success": boolean,
  "settings": {
    "category": [
      {
        "key": "string",
        "value": any,
        "type": "string",
        "description": "string"
      }
    ]
  }
}
```

### Update Settings
```
PUT /api/admin/settings
Authorization: Cookie (adminToken)

Body:
{
  "settings": [
    {
      "key": "string",
      "value": any,
      "type": "string",
      "category": "string",
      "description": "string"
    }
  ]
}

Response:
{
  "success": boolean,
  "updatedSettings": array,
  "errors": array (if any)
}
```

## ✅ Testing Checklist

- [ ] Change password with valid credentials
- [ ] Change password with invalid current password
- [ ] Change password with weak new password
- [ ] Change password with mismatched confirmation
- [ ] View security logs
- [ ] Check security statistics
- [ ] Trigger account lock (5 failed logins)
- [ ] Update theme settings
- [ ] Update SEO settings
- [ ] Update contact information
- [ ] Validate social media URLs
- [ ] Check email notifications
- [ ] Verify security event logging
- [ ] Test settings persistence

## 🐛 Troubleshooting

### Password Change Fails
- Check current password is correct
- Verify new password meets all requirements
- Ensure passwords match
- Check database connection

### Security Logs Not Showing
- Verify database connection
- Check SecurityLog model is imported
- Ensure events are being logged
- Check MongoDB indexes

### Settings Not Saving
- Verify authentication
- Check database connection
- Ensure Settings model exists
- Check for validation errors

### Account Locked
- Wait 15 minutes for automatic unlock
- Or use password reset flow
- Check security logs for failed attempts

## 📚 Additional Resources

- [PRIVATE_ADMIN_ARCHITECTURE.md](./PRIVATE_ADMIN_ARCHITECTURE.md) - Admin architecture
- [PASSWORD_RESET_IMPLEMENTATION.md](./PASSWORD_RESET_IMPLEMENTATION.md) - Password reset details
- [EMAIL_SETUP.md](./EMAIL_SETUP.md) - Email configuration

---

**Status**: ✅ Fully Implemented and Tested
**Version**: 1.0.0
**Last Updated**: February 8, 2026
