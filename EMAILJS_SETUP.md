# EmailJS Setup Guide

This guide will help you set up EmailJS to send emails from the booking form.

## Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account (free tier includes 200 emails/month)
3. Verify your email address

## Step 2: Add Email Service

1. Log in to your EmailJS dashboard
2. Go to **Email Services** → **Add New Service**
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions to connect your email account
5. **Copy the Service ID** (you'll need this later)

## Step 3: Create Email Template

1. Go to **Email Templates** → **Create New Template**
2. Use the following template structure:

**Template Name:** Booking Request

**Subject:** New Booking Request from {{from_name}}

**Content:**
```
Hello,

You have received a new booking request:

Name: {{from_name}}
Phone: {{from_phone}}
Address: {{from_address}}
Service Type: {{service_type}}

Message:
{{message}}

Please contact the customer to confirm the booking.

Best regards,
Home Maid Agency
```

3. **Copy the Template ID** (you'll need this later)

## Step 4: Get Your Public Key

1. Go to **Account** → **General**
2. Find your **Public Key**
3. **Copy the Public Key** (you'll need this later)

## Step 5: Configure in script.js

Open `script.js` and update the following constants:

```javascript
// EmailJS Configuration
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'; // Replace with your Public Key
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'; // Replace with your Service ID
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'; // Replace with your Template ID
const RECIPIENT_EMAIL = 'your-email@example.com'; // Replace with your email address
```

**Example:**
```javascript
const EMAILJS_PUBLIC_KEY = 'abc123xyz789';
const EMAILJS_SERVICE_ID = 'service_gmail';
const EMAILJS_TEMPLATE_ID = 'template_booking';
const RECIPIENT_EMAIL = 'info@homemaidagency.com';
```

## Step 6: Test the Integration

1. Open your website
2. Fill out the booking form
3. Submit the form
4. Check your email inbox for the booking request

## Troubleshooting

### Email not sending?
- Check browser console for errors
- Verify all IDs and keys are correct
- Make sure EmailJS service is active
- Check if you've exceeded the free tier limit (200 emails/month)

### Template variables not working?
- Make sure variable names match exactly (case-sensitive)
- Use double curly braces: `{{variable_name}}`

### Need more emails?
- Upgrade to a paid plan on EmailJS
- Or use the free tier (200 emails/month is usually enough for small businesses)

## Security Note

The Public Key is safe to expose in frontend code. However, for production:
- Consider using environment variables
- Set up rate limiting
- Monitor email usage

## Support

For EmailJS support, visit: [https://www.emailjs.com/docs/](https://www.emailjs.com/docs/)




