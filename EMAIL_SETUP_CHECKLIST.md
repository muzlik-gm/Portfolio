# Email System Setup Checklist

Use this checklist to set up and verify your email system.

## 📋 Setup Checklist

### Phase 1: Basic Configuration (5 minutes)

- [ ] **Choose email provider**
  - [ ] Gmail (for development)
  - [ ] SendGrid (for production)
  - [ ] AWS SES (for scale)
  - [ ] Mailgun (alternative)
  - [ ] Other SMTP provider

- [ ] **Get credentials**
  - [ ] SMTP host
  - [ ] SMTP port
  - [ ] SMTP username
  - [ ] SMTP password/API key

- [ ] **Configure environment variables**
  - [ ] Copy `.env.example` to `.env` or `.env.local`
  - [ ] Set `SMTP_HOST`
  - [ ] Set `SMTP_PORT`
  - [ ] Set `SMTP_SECURE`
  - [ ] Set `SMTP_USER`
  - [ ] Set `SMTP_PASS`
  - [ ] Set `SMTP_FROM_NAME`
  - [ ] Set `SMTP_FROM_EMAIL`

### Phase 2: Testing (5 minutes)

- [ ] **Install dependencies**
  ```bash
  npm install
  ```

- [ ] **Test email configuration**
  ```bash
  npx tsx scripts/test-email.ts your-email@example.com
  ```

- [ ] **Verify test email received**
  - [ ] Check inbox
  - [ ] Check spam folder
  - [ ] Verify email looks correct
  - [ ] Verify links work

- [ ] **Test password reset flow**
  - [ ] Start dev server: `npm run dev`
  - [ ] Go to `/admin/forgot-password`
  - [ ] Enter email address
  - [ ] Check email received
  - [ ] Click reset link
  - [ ] Set new password
  - [ ] Verify success message
  - [ ] Verify password changed email received

### Phase 3: Customization (Optional, 10 minutes)

- [ ] **Customize email templates**
  - [ ] Update brand name in templates
  - [ ] Change colors to match brand
  - [ ] Add logo (if desired)
  - [ ] Update footer text
  - [ ] Test customized emails

- [ ] **Adjust token expiration**
  - [ ] Edit `forgot-password/route.ts`
  - [ ] Change expiration time (default: 1 hour)
  - [ ] Test with new expiration

- [ ] **Add additional email types**
  - [ ] Create new template in `templates.ts`
  - [ ] Add service function in `service.ts`
  - [ ] Test new email type

### Phase 4: Production Preparation (30 minutes)

- [ ] **Switch to production email service**
  - [ ] Sign up for production service
  - [ ] Verify sender domain/email
  - [ ] Update environment variables
  - [ ] Test with production credentials

- [ ] **Set up DNS records**
  - [ ] Add SPF record
  - [ ] Add DKIM record (from provider)
  - [ ] Add DMARC record
  - [ ] Verify DNS propagation

- [ ] **Test spam score**
  - [ ] Send test email
  - [ ] Forward to check@mail-tester.com
  - [ ] Visit https://www.mail-tester.com
  - [ ] Aim for score of 10/10
  - [ ] Fix any issues found

- [ ] **Security hardening**
  - [ ] Enable HTTPS for all reset links
  - [ ] Add rate limiting (optional)
  - [ ] Set up monitoring
  - [ ] Configure error tracking
  - [ ] Review security settings

### Phase 5: Deployment (15 minutes)

- [ ] **Update production environment**
  - [ ] Set production environment variables
  - [ ] Verify `NEXTAUTH_URL` is correct
  - [ ] Verify `SMTP_FROM_EMAIL` is correct
  - [ ] Deploy to production

- [ ] **Test in production**
  - [ ] Test forgot password flow
  - [ ] Verify emails arrive
  - [ ] Check spam folder
  - [ ] Test on multiple email clients
  - [ ] Verify all links work with HTTPS

- [ ] **Monitor initial emails**
  - [ ] Check delivery rate
  - [ ] Monitor bounce rate
  - [ ] Check spam complaints
  - [ ] Review error logs

### Phase 6: Ongoing Maintenance

- [ ] **Regular monitoring**
  - [ ] Check email delivery rate weekly
  - [ ] Monitor bounce rate
  - [ ] Review error logs
  - [ ] Check spam score monthly

- [ ] **Performance optimization**
  - [ ] Review email sending times
  - [ ] Optimize template size
  - [ ] Monitor database queries
  - [ ] Check token expiration rate

- [ ] **Security updates**
  - [ ] Review failed login attempts
  - [ ] Monitor password reset requests
  - [ ] Check for suspicious activity
  - [ ] Update dependencies regularly

## 🎯 Quick Reference

### Gmail Setup (Development)
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-16-char-app-password
SMTP_FROM_NAME=Your App
SMTP_FROM_EMAIL=your-email@gmail.com
```

**Get App Password**: https://myaccount.google.com/apppasswords

### SendGrid Setup (Production)
```env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=apikey
SMTP_PASS=your-sendgrid-api-key
SMTP_FROM_NAME=Your App
SMTP_FROM_EMAIL=verified@yourdomain.com
```

**Sign Up**: https://sendgrid.com

### AWS SES Setup (Scale)
```env
SMTP_HOST=email-smtp.us-east-1.amazonaws.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-aws-smtp-username
SMTP_PASS=your-aws-smtp-password
SMTP_FROM_NAME=Your App
SMTP_FROM_EMAIL=verified@yourdomain.com
```

**AWS Console**: https://console.aws.amazon.com/ses

## 🧪 Testing Commands

```bash
# Test email configuration
npx tsx scripts/test-email.ts your-email@example.com

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 📊 Success Criteria

### Development
- [ ] Test email received in inbox
- [ ] Password reset flow works end-to-end
- [ ] All email templates render correctly
- [ ] No errors in console logs

### Production
- [ ] Spam score 8/10 or higher
- [ ] Email delivery rate > 95%
- [ ] Bounce rate < 5%
- [ ] No spam complaints
- [ ] All DNS records verified
- [ ] HTTPS enabled for all links
- [ ] Monitoring in place

## 🐛 Troubleshooting Checklist

### Emails Not Sending
- [ ] Check SMTP credentials are correct
- [ ] Verify port is open (587 or 465)
- [ ] Check firewall settings
- [ ] Review server logs
- [ ] Test with telnet: `telnet smtp.gmail.com 587`

### Emails in Spam
- [ ] Verify SPF record is set
- [ ] Verify DKIM is configured
- [ ] Verify DMARC is set
- [ ] Check spam score at mail-tester.com
- [ ] Use custom domain (not Gmail)
- [ ] Review email content

### Token Issues
- [ ] Verify token expiration time
- [ ] Check server time is correct
- [ ] Verify token is being hashed correctly
- [ ] Check database for token storage
- [ ] Review token generation code

### UI Issues
- [ ] Check browser console for errors
- [ ] Verify API endpoints are accessible
- [ ] Test on different browsers
- [ ] Check mobile responsiveness
- [ ] Review network requests

## 📚 Documentation Reference

| Issue | Document | Section |
|-------|----------|---------|
| Quick setup | [QUICK_START_EMAIL.md](./QUICK_START_EMAIL.md) | All |
| Provider setup | [EMAIL_SETUP.md](./EMAIL_SETUP.md) | Choose Your Email Provider |
| Spam issues | [EMAIL_SETUP.md](./EMAIL_SETUP.md) | Avoiding Spam Folder |
| Customization | [PASSWORD_RESET_IMPLEMENTATION.md](./PASSWORD_RESET_IMPLEMENTATION.md) | Customization |
| Architecture | [EMAIL_SYSTEM_DIAGRAM.md](./EMAIL_SYSTEM_DIAGRAM.md) | All |
| API usage | [PASSWORD_RESET_IMPLEMENTATION.md](./PASSWORD_RESET_IMPLEMENTATION.md) | API Endpoints |

## ✅ Completion

Once you've completed all items in Phases 1-5, your email system is ready for production!

**Estimated Total Time**: 1-2 hours (including testing and verification)

---

**Need Help?**
- Review [QUICK_START_EMAIL.md](./QUICK_START_EMAIL.md) for quick setup
- Check [EMAIL_SETUP.md](./EMAIL_SETUP.md) for detailed instructions
- See [PASSWORD_RESET_IMPLEMENTATION.md](./PASSWORD_RESET_IMPLEMENTATION.md) for technical details
