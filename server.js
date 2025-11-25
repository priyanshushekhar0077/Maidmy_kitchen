const express = require('express');
const cors = require('cors');
const Razorpay = require('razorpay');
const crypto = require('crypto');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // Serve static files

// Razorpay Configuration
const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_Rj6em9W1dDa8fA',
    key_secret: process.env.RAZORPAY_KEY_SECRET || 'WZ81fPbbGJG6g4ihGBWz2IdX'
});

// API Routes

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Server is running' });
});

// Create Razorpay Order
app.post('/api/create-order', async (req, res) => {
    try {
        const { amount, currency = 'INR', receipt, notes } = req.body;

        if (!amount || amount < 10000) { // Minimum ₹100
            return res.status(400).json({ 
                error: 'Amount must be at least ₹100 (10000 paise)' 
            });
        }

        const options = {
            amount: amount, // Amount in paise
            currency: currency,
            receipt: receipt || `receipt_${Date.now()}`,
            notes: notes || {}
        };

        const order = await razorpay.orders.create(options);

        res.json({
            id: order.id,
            amount: order.amount,
            currency: order.currency,
            receipt: order.receipt,
            status: order.status
        });
    } catch (error) {
        console.error('Error creating order:', error);
        res.status(500).json({ 
            error: 'Failed to create order',
            message: error.message 
        });
    }
});

// Verify Payment
app.post('/api/verify-payment', (req, res) => {
    try {
        const { 
            razorpay_order_id, 
            razorpay_payment_id, 
            razorpay_signature,
            bookingDetails 
        } = req.body;

        if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
            return res.status(400).json({ 
                error: 'Missing payment verification data' 
            });
        }

        // Generate signature
        const text = `${razorpay_order_id}|${razorpay_payment_id}`;
        const generated_signature = crypto
            .createHmac('sha256', razorpay.key_secret)
            .update(text)
            .digest('hex');

        // Verify signature
        if (generated_signature === razorpay_signature) {
            // Payment verified successfully
            // Here you would typically save booking details to database
            
            console.log('Payment verified successfully:', {
                order_id: razorpay_order_id,
                payment_id: razorpay_payment_id,
                bookingDetails: bookingDetails
            });

            // TODO: Save booking to database
            // Example:
            // await saveBookingToDatabase({
            //     orderId: razorpay_order_id,
            //     paymentId: razorpay_payment_id,
            //     ...bookingDetails,
            //     status: 'confirmed',
            //     createdAt: new Date()
            // });

            res.json({
                success: true,
                message: 'Payment verified successfully',
                order_id: razorpay_order_id,
                payment_id: razorpay_payment_id
            });
        } else {
            res.status(400).json({
                success: false,
                error: 'Invalid payment signature'
            });
        }
    } catch (error) {
        console.error('Error verifying payment:', error);
        res.status(500).json({
            success: false,
            error: 'Payment verification failed',
            message: error.message
        });
    }
});

// Get Payment Details
app.get('/api/payment/:paymentId', async (req, res) => {
    try {
        const { paymentId } = req.params;
        const payment = await razorpay.payments.fetch(paymentId);
        res.json(payment);
    } catch (error) {
        console.error('Error fetching payment:', error);
        res.status(500).json({ 
            error: 'Failed to fetch payment details',
            message: error.message 
        });
    }
});

// Serve frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
    console.log(`📝 API endpoints available at http://localhost:${PORT}/api`);
    console.log(`💳 Razorpay Key ID: ${razorpay.key_id}`);
});





