# EmailJS Template Update Guide

## Important: Update Your EmailJS Template

Your EmailJS template needs to be updated to match the new variable names. Follow these steps:

## Step 1: Go to Your EmailJS Template

1. Log in to [EmailJS Dashboard](https://dashboard.emailjs.com/)
2. Go to **Email Templates**
3. Click on your template: `template_r03c5dn`

## Step 2: Update Template Variables

Replace your current template with this one:

### Subject Line:
```
New Booking Request from {{Customer Name}}
```

### Email Body:
```
Hello Home Maid Agency,

You have received a new booking request:

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CUSTOMER DETAILS:

Customer Name: {{Customer Name}}
Phone: {{Phone}}
Email: {{Email}}
Location: {{Location}}
Date: {{Date}}
Service Type: {{Service Type}}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Please contact the customer to confirm the booking and discuss pricing.

Best regards,
MaidService Booking System

---
This email was sent from MaidService booking form.
```

## Step 3: Variable Names (Case-Sensitive)

Make sure you use these **exact** variable names in your template:

- `{{Customer Name}}` - Customer's full name
- `{{Phone}}` - Customer's phone number
- `{{Email}}` - Customer's email address
- `{{Location}}` - Customer's address
- `{{Date}}` - Booking request date
- `{{Service Type}}` - Selected service type

## Step 4: Save and Test

1. Click **Save** in EmailJS dashboard
2. Test the template with sample data
3. Submit a booking form on your website
4. Check your email inbox

## Alternative: If Variables Don't Work

If the above variables don't work, try these alternative names (they're also sent):

- `{{customer_name}}` instead of `{{Customer Name}}`
- `{{customer_phone}}` instead of `{{Phone}}`
- `{{customer_email}}` instead of `{{Email}}`
- `{{customer_address}}` instead of `{{Location}}`
- `{{booking_date}}` instead of `{{Date}}`
- `{{service_type}}` instead of `{{Service Type}}`

## What Changed?

1. ✅ Added **Email field** to the booking form
2. ✅ Added **Date** automatically (current date)
3. ✅ Updated all variable names to match EmailJS template
4. ✅ All customer details now properly mapped

## Testing

After updating the template:

1. Fill out the booking form with:
   - Name: Test User
   - Phone: 1234567890
   - Email: test@example.com
   - Address: Test Address, New Delhi
   - Service: Daily Cooking

2. Submit the form

3. Check your email - you should see:
   - ✅ Customer Name filled
   - ✅ Phone filled
   - ✅ Email filled
   - ✅ Location filled
   - ✅ Date filled
   - ✅ Service Type filled

## Still Having Issues?

1. Check browser console (F12) for any errors
2. Verify variable names match exactly (case-sensitive)
3. Test template directly in EmailJS dashboard
4. Check EmailJS Activity logs for errors




