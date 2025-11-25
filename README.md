# Home Maid Agency Website

A professional website for a home maid agency offering cooking services in New Delhi, with integrated Razorpay payment gateway and WhatsApp support.

## Features

- 🎨 Modern Bootstrap 5 UI with light blue theme and orange CTAs
- 💳 Razorpay payment gateway integration
- 📧 EmailJS integration for SMTP email sending
- 📱 WhatsApp support for customer communication
- 📝 Booking form with modal popup
- 🔒 Secure payment verification on backend
- 📱 Fully responsive design
- 🗺️ Google Maps integration
- 📋 Terms and Conditions page

## Tech Stack

### Frontend
- HTML5
- CSS3
- Bootstrap 5.3.0
- Bootstrap Icons
- JavaScript (Vanilla)
- Razorpay Checkout
- EmailJS (for email sending)

### Backend
- Node.js
- Express.js
- Razorpay SDK

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment Variables** (Optional)
   - Copy `.env.example` to `.env` (if using dotenv package)
   - Or set environment variables directly:
     ```bash
     export RAZORPAY_KEY_ID=rzp_test_Rj6em9W1dDa8fA
     export RAZORPAY_KEY_SECRET=WZ81fPbbGJG6g4ihGBWz2IdX
     export PORT=3000
     ```

3. **Start the Server**
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

4. **Access the Website**
   - Open your browser and navigate to: `http://localhost:3000`
   - The API will be available at: `http://localhost:3000/api`

## API Endpoints

### Health Check
- `GET /api/health` - Check if server is running

### Payment
- `POST /api/create-order` - Create a Razorpay order
  ```json
  {
    "amount": 10000,
    "currency": "INR",
    "receipt": "receipt_123",
    "notes": {
      "name": "John Doe",
      "phone": "1234567890"
    }
  }
  ```

- `POST /api/verify-payment` - Verify payment signature
  ```json
  {
    "razorpay_order_id": "order_xxx",
    "razorpay_payment_id": "pay_xxx",
    "razorpay_signature": "signature_xxx",
    "bookingDetails": {
      "name": "John Doe",
      "phone": "1234567890",
      "address": "New Delhi",
      "service": "daily",
      "amount": 100
    }
  }
  ```

- `GET /api/payment/:paymentId` - Get payment details

## Configuration

### Update WhatsApp Number
Edit `script.js` and update the `WHATSAPP_NUMBER` constant:
```javascript
const WHATSAPP_NUMBER = '919758569586'; // WhatsApp number with country code
const PHONE_NUMBER = '9758569586'; // Phone number for calling
```

### Update API URL
If deploying to a different server, update `API_BASE_URL` in `script.js`:
```javascript
const API_BASE_URL = 'http://localhost:3000/api'; // Update with your server URL
```

### EmailJS Setup
To enable email sending from the booking form:

1. **Sign up for EmailJS**: Go to [https://www.emailjs.com/](https://www.emailjs.com/) and create a free account
2. **Set up Email Service**: Connect your email provider (Gmail, Outlook, etc.)
3. **Create Email Template**: Create a template for booking requests
4. **Update Configuration**: Edit `script.js` and update:
   ```javascript
   const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
   const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
   const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
   const RECIPIENT_EMAIL = 'your-email@example.com';
   ```

For detailed setup instructions, see [EMAILJS_SETUP.md](EMAILJS_SETUP.md)

## Project Structure

```
HOME/
├── index.html          # Main HTML file
├── styles.css          # Custom CSS styles
├── script.js           # Frontend JavaScript
├── server.js           # Backend Express server
├── package.json        # Node.js dependencies
├── .env.example        # Environment variables template
└── README.md          # This file
```

## Payment Testing

The website uses Razorpay test mode. You can test payments using:
- Test Card: 4111 1111 1111 1111
- CVV: Any 3 digits
- Expiry: Any future date
- OTP: 1234

## Production Deployment

Before deploying to production:

1. **Update Razorpay Keys**
   - Replace test keys with live keys from Razorpay dashboard
   - Update `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`

2. **Add Database**
   - Implement database to store bookings
   - Add booking persistence in `server.js`

3. **Environment Variables**
   - Use environment variables for sensitive data
   - Never commit `.env` file to version control

4. **HTTPS**
   - Deploy with HTTPS (required for Razorpay)
   - Update CORS settings if needed

5. **Error Handling**
   - Add comprehensive error logging
   - Set up monitoring and alerts

## Support

For issues or questions, contact via WhatsApp using the integrated WhatsApp button on the website.

## License

ISC

