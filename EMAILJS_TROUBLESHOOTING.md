# EmailJS Troubleshooting Guide

## Current Configuration

Your EmailJS configuration in `script.js`:
- **Public Key**: `TgZPrgEbC0ZvvzLgf`
- **Service ID**: `service_lohtzts`
- **Template ID**: `template_r03c5dn`
- **Recipient Email**: `priyanshushekhar0077@gmail.com`

## Common Issues and Solutions

### 1. Check Your EmailJS Template Variables

Your EmailJS template must use these variable names (case-sensitive):

**Required Variables:**
- `{{from_name}}` - Customer's name
- `{{from_phone}}` - Customer's phone number
- `{{from_address}}` - Customer's address
- `{{service_type}}` - Service type selected

**Optional Variables (also sent):**
- `{{to_name}}` - Recipient name
- `{{message}}` - Full booking message
- `{{user_name}}`, `{{user_phone}}`, `{{user_address}}`, `{{service}}` - Alternative variable names

### 2. Verify Your EmailJS Template

Go to your EmailJS dashboard → Email Templates → `template_r03c5dn`

**Template should look like this:**

**Subject:**
```
New Booking Request from {{from_name}}
```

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

### 3. Check Browser Console

Open browser console (F12) and look for:
- ✅ "EmailJS initialized successfully" - Good!
- ✅ "Sending email with params..." - Email is being sent
- ❌ Any error messages - Check the error details

### 4. Verify Service is Active

1. Go to EmailJS Dashboard → Email Services
2. Check that `service_lohtzts` is **Active** (green status)
3. If inactive, click to activate it

### 5. Check EmailJS Account Limits

- Free tier: 200 emails/month
- Check your usage in EmailJS dashboard
- If exceeded, upgrade or wait for next month

### 6. Test EmailJS Directly

You can test your EmailJS setup directly in the dashboard:
1. Go to Email Templates → `template_r03c5dn`
2. Click "Test" button
3. Fill in test values and send
4. Check if email is received

### 7. Common Error Codes

- **400**: Invalid template parameters - Check variable names match
- **401**: Unauthorized - Check Public Key is correct
- **404**: Service/Template not found - Check IDs are correct
- **429**: Rate limit exceeded - Too many requests

### 8. Debug Steps

1. **Open browser console** (F12 → Console tab)
2. **Submit booking form**
3. **Check console logs**:
   - Look for "Sending email with params..."
   - Check for any error messages
   - Note the error status code

4. **Verify in EmailJS Dashboard**:
   - Go to EmailJS → Activity
   - Check if emails are being sent
   - See error details if any

### 9. Quick Fix Checklist

- [ ] Public Key is correct: `TgZPrgEbC0ZvvzLgf`
- [ ] Service ID is correct: `service_lohtzts`
- [ ] Template ID is correct: `template_r03c5dn`
- [ ] Service is Active in EmailJS dashboard
- [ ] Template variables match (case-sensitive)
- [ ] EmailJS SDK is loaded (check Network tab)
- [ ] Not exceeded monthly email limit
- [ ] Recipient email is correct: `priyanshushekhar0077@gmail.com`

### 10. Still Not Working?

1. **Check EmailJS Dashboard → Activity** for detailed error logs
2. **Try sending a test email** from EmailJS dashboard
3. **Verify email service** (Gmail/Outlook) is properly connected
4. **Check spam folder** - emails might be going there
5. **Contact EmailJS support** if issue persists

## Testing

After fixing issues, test the booking form:
1. Fill out the form
2. Submit it
3. Check console for success/error messages
4. Check your email inbox (and spam folder)
5. Verify WhatsApp message is also sent

## Need Help?

If you're still having issues:
1. Check browser console for specific error messages
2. Verify all IDs in EmailJS dashboard
3. Test email template directly in EmailJS
4. Check EmailJS documentation: https://www.emailjs.com/docs/




