// Backend API URL (update this to your backend URL)
const API_BASE_URL = 'http://localhost:3000/api';

// Razorpay Configuration (Key ID only, secret is on backend)
const RAZORPAY_KEY_ID = 'rzp_test_Rj6em9W1dDa8fA';

// WhatsApp and Phone number
const PHONE_NUMBER = '9758569586';
const WHATSAPP_NUMBER = '919758569586'; // With country code for WhatsApp

// EmailJS Configuration
// Get these from your EmailJS account: https://www.emailjs.com/
const EMAILJS_PUBLIC_KEY = 'TgZPrgEbC0ZvvzLgf'; // Replace with your EmailJS Public Key
const EMAILJS_SERVICE_ID = 'service_lohtzts'; // Replace with your EmailJS Service ID
const EMAILJS_TEMPLATE_ID = 'template_r03c5dn'; // Replace with your EmailJS Template ID
const RECIPIENT_EMAIL = 'priyanshushekhar0077@gmail.com'; // Replace with your email address

// Modal Functions using Bootstrap
function openModal() {
    const modalElement = document.getElementById('bookingModal');
    if (!modalElement) return;
    
    let modal = bootstrap.Modal.getInstance(modalElement);
    if (!modal) {
        modal = new bootstrap.Modal(modalElement);
    }
    modal.show();
}

function closeModal() {
    const modalElement = document.getElementById('bookingModal');
    const modal = bootstrap.Modal.getInstance(modalElement);
    if (modal) {
        modal.hide();
    }
}

// Initialize EmailJS
document.addEventListener('DOMContentLoaded', function() {
    // Initialize EmailJS with your public key
    if (typeof emailjs !== 'undefined') {
        try {
            emailjs.init(EMAILJS_PUBLIC_KEY);
            console.log('EmailJS initialized successfully');
        } catch (error) {
            console.error('EmailJS initialization error:', error);
        }
    } else {
        console.warn('EmailJS SDK not loaded');
    }
});

// Initialize modal functionality and other DOM elements
document.addEventListener('DOMContentLoaded', function() {
    // Open modal buttons
    const heroBookBtn = document.getElementById('heroBookBtn');
    const navBookBtn = document.querySelector('.nav-book-btn');
    const contactBookBtn = document.getElementById('contactBookBtn');
    
    if (heroBookBtn) {
        heroBookBtn.addEventListener('click', function(e) {
            e.preventDefault();
            openModal();
        });
    }
    
    if (navBookBtn) {
        navBookBtn.addEventListener('click', function(e) {
            e.preventDefault();
            openModal();
        });
    }
    
    if (contactBookBtn) {
        contactBookBtn.addEventListener('click', function(e) {
            e.preventDefault();
            openModal();
        });
    }
    
    // Update WhatsApp links
    updateWhatsAppLinks();
    
    // Add real-time validation for form fields
    setupFormValidation();
    
    // Auto-open booking modal after 5 seconds on page load
    let autoOpenTimer = setTimeout(function() {
        const modalElement = document.getElementById('bookingModal');
        if (modalElement) {
            // Check if modal is not already visible
            const isModalVisible = modalElement.classList.contains('show') || 
                                   modalElement.getAttribute('aria-hidden') === 'false';
            
            if (!isModalVisible) {
                openModal();
            }
        }
    }, 5000); // 5 seconds = 5000 milliseconds
    
    // Clear timer if user manually opens modal before 5 seconds
    const modalElement = document.getElementById('bookingModal');
    if (modalElement) {
        modalElement.addEventListener('shown.bs.modal', function() {
            if (autoOpenTimer) {
                clearTimeout(autoOpenTimer);
                autoOpenTimer = null;
            }
        });
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Booking Form Handler
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const form = document.getElementById('bookingForm');
    let isValid = true;
    
    // Validate all required fields
    const requiredFields = ['name', 'phone', 'email', 'city', 'address', 'service'];
    
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (!field.value.trim()) {
            field.classList.add('is-invalid');
            field.classList.remove('is-valid');
            isValid = false;
        } else {
            // Additional validation
            if (fieldId === 'phone') {
                const phonePattern = /^[0-9]{10}$/;
                if (!phonePattern.test(field.value.trim())) {
                    field.classList.add('is-invalid');
                    field.classList.remove('is-valid');
                    isValid = false;
                } else {
                    field.classList.remove('is-invalid');
                    field.classList.add('is-valid');
                }
            } else if (fieldId === 'email') {
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(field.value.trim())) {
                    field.classList.add('is-invalid');
                    field.classList.remove('is-valid');
                    isValid = false;
                } else {
                    field.classList.remove('is-invalid');
                    field.classList.add('is-valid');
                }
            } else if (fieldId === 'name') {
                if (field.value.trim().length < 2) {
                    field.classList.add('is-invalid');
                    field.classList.remove('is-valid');
                    isValid = false;
                } else {
                    field.classList.remove('is-invalid');
                    field.classList.add('is-valid');
                }
            } else if (fieldId === 'address') {
                if (field.value.trim().length < 10) {
                    field.classList.add('is-invalid');
                    field.classList.remove('is-valid');
                    isValid = false;
                } else {
                    field.classList.remove('is-invalid');
                    field.classList.add('is-valid');
                }
            } else {
                field.classList.remove('is-invalid');
                field.classList.add('is-valid');
            }
        }
    });
    
    // Validate terms and conditions checkbox
    const termsCheck = document.getElementById('termsCheck');
    if (!termsCheck.checked) {
        termsCheck.classList.add('is-invalid');
        isValid = false;
    } else {
        termsCheck.classList.remove('is-invalid');
    }
    
    // If form is not valid, show error and return
    if (!isValid) {
        // Scroll to first invalid field
        const firstInvalid = form.querySelector('.is-invalid');
        if (firstInvalid) {
            firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstInvalid.focus();
        }
        alert('Please fill in all required fields correctly.');
        return;
    }
    
    // Get form data
    const city = document.getElementById('city').value;
    const address = document.getElementById('address').value;
    const fullAddress = `${address}, ${city}`;
    
    const formData = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        city: city,
        address: address,
        fullAddress: fullAddress,
        service: document.getElementById('service').value
    };

    // Show loading state
    const submitBtn = document.querySelector('#bookingForm button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';

    // Send booking details via EmailJS and WhatsApp
    sendBookingEmail(formData)
        .then(() => {
            console.log('Email sent successfully!');
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            // Show success message
            alert('Booking request submitted successfully! We will contact you shortly.');
            // Close modal
            closeModal();
            // Reset form
            document.getElementById('bookingForm').reset();
            // Also send via WhatsApp
            sendBookingViaWhatsApp(formData);
        })
        .catch((error) => {
            console.error('Email sending failed:', error);
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            // Show error message with details
            const errorMsg = error.message || 'Email sending failed.';
            console.error('Error details:', errorMsg);
            // Still send via WhatsApp even if email fails
            alert(errorMsg + '\n\nYou can still contact us via WhatsApp.');
            sendBookingViaWhatsApp(formData);
        });
});

// Send Booking Email via EmailJS
async function sendBookingEmail(formData) {
    // Check if EmailJS is configured
    if (!EMAILJS_PUBLIC_KEY || EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY' || 
        !EMAILJS_SERVICE_ID || EMAILJS_SERVICE_ID === 'YOUR_SERVICE_ID' || 
        !EMAILJS_TEMPLATE_ID || EMAILJS_TEMPLATE_ID === 'YOUR_TEMPLATE_ID') {
        console.warn('EmailJS not configured. Please update the configuration in script.js');
        return Promise.reject('EmailJS not configured');
    }

    // Check if EmailJS is loaded
    if (typeof emailjs === 'undefined') {
        console.error('EmailJS SDK not loaded');
        return Promise.reject('EmailJS SDK not loaded');
    }

    // Get current date
    const currentDate = new Date().toLocaleDateString('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // Prepare email template parameters
    // These variable names must match your EmailJS template variables exactly
    const templateParams = {
        // Main customer details (matching EmailJS template)
        'Customer Name': formData.name,
        'Phone': formData.phone,
        'Email': formData.email,
        'Location': formData.fullAddress,
        'City': formData.city,
        'Date': currentDate,
        'Service Type': getServiceName(formData.service),
        'to_name': 'Maidmy Kitchen',
        
        // Alternative variable names (for compatibility)
        customer_name: formData.name,
        customer_phone: formData.phone,
        customer_email: formData.email,
        customer_address: formData.fullAddress,
        customer_city: formData.city,
        service_type: getServiceName(formData.service),
        booking_date: currentDate,
        
        // Additional variables
        from_name: formData.name,
        from_phone: formData.phone,
        from_email: formData.email,
        from_address: formData.fullAddress,
        from_city: formData.city,
        message: `New booking request from ${formData.name}\n\nPhone: ${formData.phone}\nEmail: ${formData.email}\nCity: ${formData.city}\nAddress: ${formData.address}\nFull Address: ${formData.fullAddress}\nService: ${getServiceName(formData.service)}\nDate: ${currentDate}`,
        
        // Reply information
        reply_to: formData.email,
        to_email: RECIPIENT_EMAIL
    };

    try {
        console.log('Sending email with params:', {
            serviceId: EMAILJS_SERVICE_ID,
            templateId: EMAILJS_TEMPLATE_ID,
            params: templateParams
        });

        // Send email using EmailJS
        const response = await emailjs.send(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            templateParams,
            EMAILJS_PUBLIC_KEY // Pass public key as 4th parameter for v4
        );
        
        console.log('Email sent successfully:', response);
        return response;
    } catch (error) {
        console.error('EmailJS error details:', {
            status: error.status,
            text: error.text,
            error: error
        });
        
        // Provide more specific error messages
        let errorMessage = 'Failed to send email. ';
        if (error.status === 400) {
            errorMessage += 'Invalid request. Please check your template parameters.';
        } else if (error.status === 401) {
            errorMessage += 'Unauthorized. Please check your Public Key.';
        } else if (error.status === 404) {
            errorMessage += 'Service or Template not found. Please check your IDs.';
        } else {
            errorMessage += `Error: ${error.text || error.message || 'Unknown error'}`;
        }
        
        throw new Error(errorMessage);
    }
}

// Send Booking Details via WhatsApp
function sendBookingViaWhatsApp(formData) {
    // Create WhatsApp message with booking details
    const message = `Hello! I would like to book a cooking service.\n\n` +
        `Customer Name: ${formData.name}\n` +
        `Phone: ${formData.phone}\n` +
        `Email: ${formData.email || 'Not provided'}\n` +
        `Address: ${formData.address}\n` +
        `Service Type: ${getServiceName(formData.service)}\n\n` +
        `Please confirm the booking and provide pricing details.`;
    
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
}

// Create Razorpay Order via Backend (kept for future use if needed)
async function createRazorpayOrder(formData) {
    try {
        // Show loading state
        const submitBtn = document.querySelector('#bookingForm button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Processing...';

        // Create order on backend
        const response = await fetch(`${API_BASE_URL}/create-order`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                amount: formData.amount,
                currency: 'INR',
                receipt: `receipt_${Date.now()}`,
                notes: {
                    name: formData.name,
                    phone: formData.phone,
                    address: formData.address,
                    service: formData.service
                }
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Failed to create order');
        }

        // Initialize Razorpay with order from backend
        const options = {
            key: RAZORPAY_KEY_ID,
            amount: data.amount,
            currency: data.currency,
            order_id: data.id,
            name: 'Maidmy Kitchen',
            description: `Cooking Service: ${getServiceName(formData.service)}`,
            handler: async function(response) {
                // Verify payment on backend
                await verifyPayment(response, formData);
            },
            prefill: {
                name: formData.name,
                contact: formData.phone,
                email: ''
            },
            theme: {
                color: '#2196F3'
            },
            modal: {
                ondismiss: function() {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;
                    console.log('Payment cancelled by user');
                }
            }
        };

        const razorpay = new Razorpay(options);
        
        razorpay.on('payment.failed', function(response) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
            handlePaymentFailure(response);
        });

        razorpay.open();
        
        // Reset button state after opening payment modal
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;

    } catch (error) {
        console.error('Error creating order:', error);
        alert('Error: ' + error.message + '. Please try again or contact us on WhatsApp.');
        const submitBtn = document.querySelector('#bookingForm button[type="submit"]');
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="bi bi-credit-card"></i> Proceed to Payment';
    }
}

// Verify Payment on Backend
async function verifyPayment(paymentResponse, formData) {
    try {
        const response = await fetch(`${API_BASE_URL}/verify-payment`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                razorpay_order_id: paymentResponse.razorpay_order_id,
                razorpay_payment_id: paymentResponse.razorpay_payment_id,
                razorpay_signature: paymentResponse.razorpay_signature,
                bookingDetails: {
                    name: formData.name,
                    phone: formData.phone,
                    address: formData.address,
                    service: formData.service,
                    amount: formData.amount / 100
                }
            })
        });

        const data = await response.json();

        if (data.success) {
            handlePaymentSuccess(paymentResponse, formData);
        } else {
            throw new Error(data.error || 'Payment verification failed');
        }
    } catch (error) {
        console.error('Payment verification error:', error);
        alert('Payment verification failed. Please contact us on WhatsApp with your payment ID: ' + paymentResponse.razorpay_payment_id);
    }
}

// Handle Payment Success
function handlePaymentSuccess(response, formData) {
    console.log('Payment successful:', response);
    
    // Send WhatsApp message with booking details
    const message = `Hello! I have successfully booked a cooking service.\n\n` +
        `Name: ${formData.name}\n` +
        `Phone: ${formData.phone}\n` +
        `Address: ${formData.address}\n` +
        `Service: ${getServiceName(formData.service)}\n` +
        `Amount: ₹${formData.amount / 100}\n` +
        `Payment ID: ${response.razorpay_payment_id}`;
    
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    
    // Close modal first
    closeModal();
    
    // Show success message
    alert('Payment Successful! Redirecting to WhatsApp...');
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Reset form
    document.getElementById('bookingForm').reset();
}

// Handle Payment Failure
function handlePaymentFailure(response) {
    console.error('Payment failed:', response);
    alert('Payment failed. Please try again or contact us on WhatsApp.');
    
    // Optionally open WhatsApp for support
    const supportMessage = 'Hello! I faced an issue with the payment. Can you help?';
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(supportMessage)}`;
    // Uncomment to auto-open WhatsApp on payment failure
    // window.open(whatsappUrl, '_blank');
}

// Get Service Name
function getServiceName(serviceValue) {
    const services = {
        'daily': 'Daily Cooking',
        'meal-planning': 'Meal Planning',
        'special': 'Special Occasions',
        'regional': 'Regional Cuisines'
    };
    return services[serviceValue] || serviceValue;
}

// Update WhatsApp links with actual number
function updateWhatsAppLinks() {
    // Update all WhatsApp links
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
    whatsappLinks.forEach(link => {
        const currentHref = link.getAttribute('href');
        const newHref = currentHref.replace(/wa\.me\/\d+/, `wa.me/${WHATSAPP_NUMBER}`);
        link.setAttribute('href', newHref);
    });
}

// Setup real-time form validation
function setupFormValidation() {
    const form = document.getElementById('bookingForm');
    if (!form) return;
    
    // Validate name field
    const nameField = document.getElementById('name');
    if (nameField) {
        nameField.addEventListener('blur', function() {
            if (this.value.trim().length < 2) {
                this.classList.add('is-invalid');
                this.classList.remove('is-valid');
            } else {
                this.classList.remove('is-invalid');
                this.classList.add('is-valid');
            }
        });
    }
    
    // Validate phone field
    const phoneField = document.getElementById('phone');
    if (phoneField) {
        phoneField.addEventListener('input', function() {
            // Remove non-numeric characters
            this.value = this.value.replace(/[^0-9]/g, '');
        });
        phoneField.addEventListener('blur', function() {
            const phonePattern = /^[0-9]{10}$/;
            if (!phonePattern.test(this.value.trim())) {
                this.classList.add('is-invalid');
                this.classList.remove('is-valid');
            } else {
                this.classList.remove('is-invalid');
                this.classList.add('is-valid');
            }
        });
    }
    
    // Validate email field
    const emailField = document.getElementById('email');
    if (emailField) {
        emailField.addEventListener('blur', function() {
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(this.value.trim())) {
                this.classList.add('is-invalid');
                this.classList.remove('is-valid');
            } else {
                this.classList.remove('is-invalid');
                this.classList.add('is-valid');
            }
        });
    }
    
    // Validate city field
    const cityField = document.getElementById('city');
    if (cityField) {
        cityField.addEventListener('change', function() {
            if (this.value === '') {
                this.classList.add('is-invalid');
                this.classList.remove('is-valid');
            } else {
                this.classList.remove('is-invalid');
                this.classList.add('is-valid');
            }
        });
    }
    
    // Validate address field
    const addressField = document.getElementById('address');
    if (addressField) {
        addressField.addEventListener('blur', function() {
            if (this.value.trim().length < 10) {
                this.classList.add('is-invalid');
                this.classList.remove('is-valid');
            } else {
                this.classList.remove('is-invalid');
                this.classList.add('is-valid');
            }
        });
    }
    
    // Validate service field
    const serviceField = document.getElementById('service');
    if (serviceField) {
        serviceField.addEventListener('change', function() {
            if (this.value === '') {
                this.classList.add('is-invalid');
                this.classList.remove('is-valid');
            } else {
                this.classList.remove('is-invalid');
                this.classList.add('is-valid');
            }
        });
    }
    
    // Validate terms checkbox
    const termsCheck = document.getElementById('termsCheck');
    if (termsCheck) {
        termsCheck.addEventListener('change', function() {
            if (this.checked) {
                this.classList.remove('is-invalid');
            } else {
                this.classList.add('is-invalid');
            }
        });
    }
}

// Note: For production use, you need to:
// 1. Create a backend API to generate Razorpay orders securely
// 2. Verify payment signatures on the backend
// 3. Store booking and payment information in a database
// 4. Send confirmation emails/SMS to customers

