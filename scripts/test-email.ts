/**
 * Email Configuration Test Script
 * 
 * Run this script to test your email configuration:
 * npx tsx scripts/test-email.ts your-email@example.com
 */

import { sendEmail, verifyEmailConfig } from '../src/lib/email';

async function testEmailConfiguration(recipientEmail: string) {
  console.log('🔍 Testing Email Configuration...\n');

  // Check if environment variables are set
  console.log('📋 Checking environment variables:');
  const requiredVars = ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS'];
  const optionalVars = ['SMTP_PORT', 'SMTP_SECURE', 'SMTP_FROM_NAME', 'SMTP_FROM_EMAIL'];

  let allRequired = true;
  for (const varName of requiredVars) {
    const isSet = !!process.env[varName];
    console.log(`   ${isSet ? '✅' : '❌'} ${varName}: ${isSet ? 'Set' : 'Not set'}`);
    if (!isSet) allRequired = false;
  }

  console.log('\n📋 Optional variables:');
  for (const varName of optionalVars) {
    const isSet = !!process.env[varName];
    const value = isSet ? process.env[varName] : 'Not set (using default)';
    console.log(`   ${isSet ? '✅' : '⚠️'} ${varName}: ${value}`);
  }

  if (!allRequired) {
    console.error('\n❌ Missing required environment variables!');
    console.log('\nPlease set the following in your .env file:');
    console.log('   SMTP_HOST=smtp.gmail.com');
    console.log('   SMTP_USER=your-email@gmail.com');
    console.log('   SMTP_PASS=your-app-password');
    console.log('\nSee EMAIL_SETUP.md for detailed instructions.');
    process.exit(1);
  }

  // Verify SMTP connection
  console.log('\n🔌 Verifying SMTP connection...');
  try {
    const isValid = await verifyEmailConfig();
    if (isValid) {
      console.log('   ✅ SMTP connection successful!');
    } else {
      console.error('   ❌ SMTP connection failed!');
      console.log('\nPlease check your SMTP credentials and try again.');
      process.exit(1);
    }
  } catch (error) {
    console.error('   ❌ SMTP connection error:', error);
    process.exit(1);
  }

  // Send test email
  console.log(`\n📧 Sending test email to ${recipientEmail}...`);
  try {
    const emailSent = await sendEmail({
      to: recipientEmail,
      subject: '✅ Email Configuration Test - Success!',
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
                      <div style="font-size: 48px; margin-bottom: 20px;">✅</div>
                      <h1 style="margin: 0 0 20px; font-size: 24px; font-weight: 600; color: #1a1a1a;">
                        Email Configuration Successful!
                      </h1>
                      <p style="margin: 0 0 20px; font-size: 16px; line-height: 24px; color: #4a4a4a;">
                        Your email system is configured correctly and ready to use.
                      </p>
                      <div style="padding: 20px; background-color: #f0f9ff; border-left: 4px solid #0070f3; border-radius: 4px; margin: 20px 0; text-align: left;">
                        <p style="margin: 0 0 10px; font-size: 14px; line-height: 22px; color: #1a1a1a;">
                          <strong>Configuration Details:</strong>
                        </p>
                        <p style="margin: 0; font-size: 14px; line-height: 22px; color: #4a4a4a;">
                          <strong>Host:</strong> ${process.env.SMTP_HOST}<br>
                          <strong>Port:</strong> ${process.env.SMTP_PORT || '587'}<br>
                          <strong>Secure:</strong> ${process.env.SMTP_SECURE === 'true' ? 'Yes' : 'No'}<br>
                          <strong>From:</strong> ${process.env.SMTP_FROM_NAME || 'Your App'} &lt;${process.env.SMTP_FROM_EMAIL || process.env.SMTP_USER}&gt;<br>
                          <strong>Sent:</strong> ${new Date().toLocaleString()}
                        </p>
                      </div>
                      <p style="margin: 0; font-size: 14px; line-height: 22px; color: #666666;">
                        Your password reset emails, welcome emails, and other notifications will work correctly.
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
Email Configuration Test - Success!

Your email system is configured correctly and ready to use.

Configuration Details:
- Host: ${process.env.SMTP_HOST}
- Port: ${process.env.SMTP_PORT || '587'}
- Secure: ${process.env.SMTP_SECURE === 'true' ? 'Yes' : 'No'}
- From: ${process.env.SMTP_FROM_NAME || 'Your App'} <${process.env.SMTP_FROM_EMAIL || process.env.SMTP_USER}>
- Sent: ${new Date().toLocaleString()}

Your password reset emails, welcome emails, and other notifications will work correctly.

---
This is a test email from ${process.env.SMTP_FROM_NAME || 'Your App'}
      `.trim(),
    });

    if (emailSent) {
      console.log('   ✅ Test email sent successfully!');
      console.log('\n🎉 Success! Check your inbox (and spam folder) for the test email.');
      console.log('\n📝 Next steps:');
      console.log('   1. Check if the email arrived');
      console.log('   2. Verify it\'s not in spam');
      console.log('   3. If in spam, see EMAIL_SETUP.md for anti-spam tips');
      console.log('   4. Test the password reset flow at /admin/forgot-password');
    } else {
      console.error('   ❌ Failed to send test email!');
      console.log('\nCheck the error logs above for details.');
      process.exit(1);
    }
  } catch (error) {
    console.error('   ❌ Error sending test email:', error);
    process.exit(1);
  }
}

// Get recipient email from command line argument
const recipientEmail = process.argv[2];

if (!recipientEmail) {
  console.error('❌ Please provide a recipient email address:');
  console.log('   npx tsx scripts/test-email.ts your-email@example.com');
  process.exit(1);
}

// Validate email format
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailRegex.test(recipientEmail)) {
  console.error('❌ Invalid email address format!');
  process.exit(1);
}

// Run the test
testEmailConfiguration(recipientEmail)
  .then(() => {
    console.log('\n✨ Email configuration test completed!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n❌ Test failed:', error);
    process.exit(1);
  });
