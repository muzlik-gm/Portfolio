# Email System Architecture Diagram

## Password Reset Flow

```
┌─────────────────────────────────────────────────────────────────────┐
│                        PASSWORD RESET FLOW                           │
└─────────────────────────────────────────────────────────────────────┘

┌──────────┐
│  User    │
└────┬─────┘
     │
     │ 1. Visits /admin/forgot-password
     ▼
┌─────────────────────┐
│  Forgot Password    │
│  Page (Frontend)    │
└──────────┬──────────┘
           │
           │ 2. Submits email
           ▼
┌─────────────────────────────────────┐
│  POST /api/auth/forgot-password     │
│  ─────────────────────────────────  │
│  • Validate email                   │
│  • Find user in database            │
│  • Generate secure token (32 bytes) │
│  • Hash token (SHA-256)             │
│  • Store hash + expiration in DB    │
│  • Send email with unhashed token   │
└──────────┬──────────────────────────┘
           │
           │ 3. Sends email
           ▼
┌─────────────────────────────────────┐
│  Email Service (Nodemailer)         │
│  ─────────────────────────────────  │
│  • Create HTML email                │
│  • Add plain text version           │
│  • Set anti-spam headers            │
│  • Generate message ID              │
└──────────┬──────────────────────────┘
           │
           │ 4. SMTP delivery
           ▼
┌─────────────────────────────────────┐
│  SMTP Provider                      │
│  (Gmail/SendGrid/AWS SES/Mailgun)   │
└──────────┬──────────────────────────┘
           │
           │ 5. Email delivered
           ▼
┌─────────────────────┐
│  User's Inbox       │
│  ─────────────────  │
│  📧 Password Reset  │
│  [Reset Password]   │
└──────────┬──────────┘
           │
           │ 6. Clicks reset link
           ▼
┌─────────────────────────────────────┐
│  /admin/reset-password?token=xxx    │
│  (Frontend)                         │
│  ─────────────────────────────────  │
│  • Show password form               │
│  • Real-time validation             │
│  • Password strength indicator      │
└──────────┬──────────────────────────┘
           │
           │ 7. Submits new password
           ▼
┌─────────────────────────────────────┐
│  POST /api/auth/reset-password      │
│  ─────────────────────────────────  │
│  • Hash received token              │
│  • Find user with matching hash     │
│  • Verify token not expired         │
│  • Validate password strength       │
│  • Hash new password (bcrypt)       │
│  • Update user password             │
│  • Clear reset token fields         │
│  • Send confirmation email          │
└──────────┬──────────────────────────┘
           │
           │ 8. Success
           ▼
┌─────────────────────┐
│  Success Page       │
│  ─────────────────  │
│  ✅ Password Reset  │
│  → Redirect to login│
└─────────────────────┘
```

## Email Template Structure

```
┌─────────────────────────────────────────────────────────────┐
│                      EMAIL TEMPLATE                          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │              HEADER (Brand Name)                    │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │                   CONTENT                           │    │
│  │                                                     │    │
│  │  • Greeting (Hi John,)                             │    │
│  │  • Message body                                     │    │
│  │  • Call-to-action button                           │    │
│  │  • Backup text link                                │    │
│  │  • Expiration notice                               │    │
│  │  • Security tips                                    │    │
│  │                                                     │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │                   FOOTER                            │    │
│  │                                                     │    │
│  │  • Sender information                              │    │
│  │  • Disclaimer                                       │    │
│  │  • Support contact                                  │    │
│  │                                                     │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     SYSTEM COMPONENTS                            │
└─────────────────────────────────────────────────────────────────┘

┌──────────────────┐
│   Frontend       │
│   (Next.js)      │
├──────────────────┤
│ • Login Page     │
│ • Forgot PW Page │
│ • Reset PW Page  │
└────────┬─────────┘
         │
         │ HTTP Requests
         ▼
┌──────────────────────────────────────┐
│   API Routes (Next.js)               │
├──────────────────────────────────────┤
│ • /api/auth/forgot-password          │
│ • /api/auth/reset-password           │
│ • /api/admin/test-email              │
└────────┬─────────────────────────────┘
         │
         ├─────────────────┬────────────────────┐
         │                 │                    │
         ▼                 ▼                    ▼
┌─────────────────┐ ┌──────────────┐ ┌──────────────────┐
│  Email Service  │ │  Database    │ │  Auth Service    │
│  (Nodemailer)   │ │  (MongoDB)   │ │  (JWT/bcrypt)    │
├─────────────────┤ ├──────────────┤ ├──────────────────┤
│ • Send emails   │ │ • User model │ │ • Hash passwords │
│ • Templates     │ │ • Tokens     │ │ • Generate JWT   │
│ • SMTP config   │ │ • Queries    │ │ • Verify tokens  │
└────────┬────────┘ └──────────────┘ └──────────────────┘
         │
         ▼
┌─────────────────────────────────────┐
│   SMTP Provider                     │
├─────────────────────────────────────┤
│ • Gmail                             │
│ • SendGrid                          │
│ • AWS SES                           │
│ • Mailgun                           │
└─────────────────────────────────────┘
```

## Token Security Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    TOKEN SECURITY                            │
└─────────────────────────────────────────────────────────────┘

1. GENERATION
   ┌──────────────────────────────────────┐
   │ crypto.randomBytes(32)               │
   │ → "abc123...xyz789" (64 hex chars)   │
   └──────────────────────────────────────┘
                    │
                    ▼
2. HASHING (for storage)
   ┌──────────────────────────────────────┐
   │ SHA-256 hash                         │
   │ → "def456...uvw012" (64 hex chars)   │
   └──────────────────────────────────────┘
                    │
                    ▼
3. STORAGE
   ┌──────────────────────────────────────┐
   │ Database (User model)                │
   │ • resetPasswordToken: "def456..."    │
   │ • resetPasswordExpires: Date + 1h    │
   └──────────────────────────────────────┘
                    │
                    ▼
4. EMAIL (unhashed token)
   ┌──────────────────────────────────────┐
   │ Reset URL                            │
   │ /reset-password?token=abc123...xyz789│
   └──────────────────────────────────────┘
                    │
                    ▼
5. VERIFICATION
   ┌──────────────────────────────────────┐
   │ • Receive token from URL             │
   │ • Hash received token (SHA-256)      │
   │ • Compare with stored hash           │
   │ • Check expiration                   │
   │ • Verify match                       │
   └──────────────────────────────────────┘
```

## Email Types & Use Cases

```
┌─────────────────────────────────────────────────────────────┐
│                      EMAIL TYPES                             │
└─────────────────────────────────────────────────────────────┘

1. PASSWORD RESET
   Trigger: User clicks "Forgot Password"
   Purpose: Allow user to reset password
   Contains: Reset link, expiration notice
   ┌────────────────────────────────────┐
   │ 📧 Reset Your Password             │
   │ [Reset Password Button]            │
   │ Link expires in 1 hour             │
   └────────────────────────────────────┘

2. PASSWORD CHANGED
   Trigger: Password successfully changed
   Purpose: Confirm change, alert if unauthorized
   Contains: Confirmation, security tips
   ┌────────────────────────────────────┐
   │ ✅ Password Changed Successfully   │
   │ If not you, contact support        │
   └────────────────────────────────────┘

3. WELCOME EMAIL
   Trigger: New user registration
   Purpose: Welcome user, provide getting started info
   Contains: Welcome message, login link
   ┌────────────────────────────────────┐
   │ 👋 Welcome to [App Name]!          │
   │ [Get Started Button]               │
   └────────────────────────────────────┘

4. ACCOUNT LOCKED
   Trigger: Multiple failed login attempts
   Purpose: Alert user, provide unlock instructions
   Contains: Security alert, support contact
   ┌────────────────────────────────────┐
   │ ⚠️ Account Security Alert          │
   │ Account locked due to failed logins│
   └────────────────────────────────────┘

5. LOGIN NOTIFICATION
   Trigger: Login from new device/location
   Purpose: Alert user of new login
   Contains: Login details (IP, device, time)
   ┌────────────────────────────────────┐
   │ 🔔 New Login Detected              │
   │ Time: [timestamp]                  │
   │ IP: [ip address]                   │
   │ Device: [user agent]               │
   └────────────────────────────────────┘
```

## Database Schema

```
┌─────────────────────────────────────────────────────────────┐
│                      USER MODEL                              │
└─────────────────────────────────────────────────────────────┘

User {
  // Existing fields
  _id: ObjectId
  email: String (unique, indexed)
  password: String (bcrypt hashed)
  role: String (admin/editor/viewer)
  permissions: [String]
  firstName: String
  lastName: String
  createdAt: Date
  updatedAt: Date
  lastLogin: Date
  isActive: Boolean
  
  // NEW: Password reset fields
  resetPasswordToken: String (SHA-256 hashed)
  resetPasswordExpires: Date (1 hour from generation)
  
  // NEW: Security fields
  failedLoginAttempts: Number (default: 0)
  lockUntil: Date (account lock expiration)
}

Indexes:
  • email (unique)
  • resetPasswordToken (for fast lookup)
  • resetPasswordExpires (for cleanup)
```

## Anti-Spam Measures

```
┌─────────────────────────────────────────────────────────────┐
│                   ANTI-SPAM STRATEGY                         │
└─────────────────────────────────────────────────────────────┘

1. EMAIL STRUCTURE
   ✅ Proper HTML DOCTYPE
   ✅ Responsive table layout
   ✅ Plain text alternative
   ✅ Preheader text
   ✅ Professional styling

2. EMAIL HEADERS
   ✅ X-Priority: 1
   ✅ X-MSMail-Priority: High
   ✅ Importance: high
   ✅ X-Mailer: Nodemailer
   ✅ Message-ID: unique

3. CONTENT BEST PRACTICES
   ✅ Clear sender identity
   ✅ No spam trigger words
   ✅ Proper grammar/spelling
   ✅ Balanced text/image ratio
   ✅ Clear unsubscribe (if needed)

4. DNS CONFIGURATION (Production)
   ┌────────────────────────────────┐
   │ SPF Record                     │
   │ v=spf1 include:_spf.google.com │
   └────────────────────────────────┘
   ┌────────────────────────────────┐
   │ DKIM Record                    │
   │ (Provided by email service)    │
   └────────────────────────────────┘
   ┌────────────────────────────────┐
   │ DMARC Record                   │
   │ v=DMARC1; p=quarantine         │
   └────────────────────────────────┘

5. SENDER REPUTATION
   ✅ Use custom domain
   ✅ Consistent "From" address
   ✅ Warm up sending domain
   ✅ Monitor bounce rates
   ✅ Handle unsubscribes
```

## Error Handling Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    ERROR HANDLING                            │
└─────────────────────────────────────────────────────────────┘

Request → Validation → Database → Email → Response
   │          │           │         │         │
   ▼          ▼           ▼         ▼         ▼
┌──────┐  ┌──────┐   ┌──────┐  ┌──────┐  ┌──────┐
│Malfor│  │Invalid│  │DB    │  │SMTP  │  │Success│
│med   │  │Data  │  │Error │  │Error │  │       │
└──┬───┘  └──┬───┘   └──┬───┘  └──┬───┘  └──────┘
   │         │           │         │
   ▼         ▼           ▼         ▼
┌────────────────────────────────────┐
│   Error Response (JSON)            │
│   {                                │
│     success: false,                │
│     error: {                       │
│       message: "...",              │
│       code: "ERROR_CODE"           │
│     }                              │
│   }                                │
└────────────────────────────────────┘
```

---

**Legend:**
- `→` : Data flow
- `▼` : Process step
- `┌─┐` : Component/System
- `│ │` : Container
- `✅` : Implemented feature
