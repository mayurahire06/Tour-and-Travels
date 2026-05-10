import React, { useState } from 'react';
import axios from 'axios';

const PaymentComponent = ({ amount, onPaymentSuccess, onPaymentFailure }) => {
  const [loading, setLoading] = useState(false);

  // Dynamically load Razorpay script
  const loadScript = (src) => {
    return new Promise((resolve) => {
      if (window.razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement('script');
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    setLoading(true);
    try {
      // Step 1: Create order on backend
      const orderResponse = await axios.post('http://localhost:5000/api/create-order', {
        amount, // e.g., 500 (₹500 in rupees; backend converts to paise)
      });
      const { orderId } = orderResponse.data;

      // Step 2: Load Razorpay script
      const res = await loadScript('https://checkout.razorpay.com/v1/checkout.js');
      if (!res) {
        alert('Razorpay SDK failed to load. Please try again.');
        setLoading(false);
        return;
      }

      // Step 3: Open Checkout modal
      const options = {
        key: 'rzp_test_YOUR_KEY_ID', // Replace with your key_id
        amount: orderResponse.data.amount, // In paise
        currency: orderResponse.data.currency,
        name: 'Your App Name',
        description: 'Test Transaction',
        order_id: orderId,
        handler: async (response) => {
          // Step 4: On success, verify on backend
          const verifyResponse = await axios.post('http://localhost:5000/api/verify-payment', {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          });
          if (verifyResponse.data.success) {
            onPaymentSuccess(response); // e.g., navigate to success page
          } else {
            onPaymentFailure('Payment verification failed');
          }
        },
        prefill: {
          name: 'John Doe',
          email: 'john@example.com',
          contact: '9999999999',
        },
        theme: {
          color: '#3399cc',
        },
        modal: {
          ondismiss: () => {
            onPaymentFailure('Payment cancelled');
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error('Payment error:', error);
      onPaymentFailure('Payment initiation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4">
      <button
        onClick={handlePayment}
        disabled={loading}
        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? 'Processing...' : `Pay ₹${amount}`}
      </button>
    </div>
  );
};

export default PaymentComponent;