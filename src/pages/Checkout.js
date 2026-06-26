import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { useOrder } from '../contexts/OrderContext';
import './Checkout.css';

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLIC_KEY);

function CheckoutForm({ onSuccess }) {
  const stripe = useStripe();
  const elements = useElements();
  const { user } = useAuth();
  const { cartItems, cartTotal, clearCart } = useCart();
  const { createOrder } = useOrder();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [shipping, setShipping] = useState({
    fullName: user?.name || '',
    address: '',
    city: '',
    zip: ''
  });

  const resetPayment = () => {
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!stripe || !elements) {
      setError('Stripe is not initialized. Please refresh the page.');
      return;
    }

    if (loading) return;

    setLoading(true);
    setError('');

    try {
      console.log('💰 Creating new PaymentIntent for amount:', cartTotal);
      
      // 1. Create PaymentIntent
      const { data } = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/payment/create-payment-intent`,
        { 
          amount: cartTotal,
          timestamp: Date.now()
        },
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: localStorage.getItem('token') ? `Bearer ${localStorage.getItem('token')}` : undefined
          }
        }
      );

      console.log('✅ New PaymentIntent created:', data.paymentIntentId);

      if (!data.clientSecret) {
        throw new Error('No client secret received from server');
      }

      // 2. Get the card element
      const cardElement = elements.getElement(CardElement);
      
      if (!cardElement) {
        throw new Error('Card element not found');
      }

      // 3. Confirm the payment
      const { error: confirmError, paymentIntent } = await stripe.confirmCardPayment(
        data.clientSecret,
        {
          payment_method: {
            card: cardElement,
            billing_details: {
              name: shipping.fullName || 'Customer',
              email: user?.email || 'customer@example.com',
              address: {
                line1: shipping.address || '123 Main St',
                city: shipping.city || 'New York',
                postal_code: shipping.zip || '10001',
                country: 'US'
              }
            }
          }
        }
      );

      if (confirmError) {
        console.error('Payment confirmation error:', confirmError);
        
        if (confirmError.code === 'resource_missing') {
          setError('Payment session expired. Please try again.');
          resetPayment();
        } else if (confirmError.type === 'card_error' || confirmError.type === 'validation_error') {
          setError(confirmError.message);
        } else {
          setError(confirmError.message || 'Payment failed. Please try again.');
        }
        setLoading(false);
        return;
      }

      // 4. Check payment status
      if (paymentIntent && paymentIntent.status === 'succeeded') {
        console.log('✅ Payment succeeded!');
        
        // 5. CREATE ORDER AFTER SUCCESSFUL PAYMENT
        try {
          const orderData = {
            items: cartItems,
            total: cartTotal,
            shipping: shipping,
            paymentIntentId: paymentIntent.id
          };

          const newOrder = await createOrder(orderData);
          console.log('✅ Order created:', newOrder);

          // 6. Clear cart and show success
          clearCart();
          setLoading(false);
          onSuccess();
          
        } catch (orderError) {
          console.error('Error creating order:', orderError);
          setError('Payment succeeded but failed to save order. Please contact support.');
          setLoading(false);
        }
        
      } else if (paymentIntent && paymentIntent.status === 'requires_action') {
        console.log('Payment requires 3D Secure authentication');
        setLoading(false);
      } else {
        console.log('Payment status:', paymentIntent?.status);
        setError(`Payment status: ${paymentIntent?.status || 'unknown'}`);
        setLoading(false);
      }

    } catch (err) {
      console.error('Checkout error:', err);
      
      if (err.code === 'ECONNABORTED') {
        setError('Request timed out. Please try again.');
      } else if (err.response) {
        console.error('Server error:', err.response.data);
        setError(err.response.data?.error || 'Payment processing failed. Please try again.');
      } else if (err.request) {
        setError('Network error. Please check your connection.');
      } else {
        setError(err.message || 'An error occurred. Please try again.');
      }
      
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="checkoutForm">
      {/* SHIPPING INFO */}
      <div className="checkoutSection">
        <h3>SHIPPING INFO</h3>

        <input
          type="text"
          placeholder="Full Name"
          value={shipping.fullName}
          onChange={(e) =>
            setShipping({ ...shipping, fullName: e.target.value })
          }
          className="input"
          required
        />

        <input
          type="text"
          placeholder="Address"
          value={shipping.address}
          onChange={(e) =>
            setShipping({ ...shipping, address: e.target.value })
          }
          className="input"
          required
        />

        <div className="row">
          <input
            type="text"
            placeholder="City"
            value={shipping.city}
            onChange={(e) =>
              setShipping({ ...shipping, city: e.target.value })
            }
            className="input"
            required
          />

          <input
            type="text"
            placeholder="Zip Code"
            value={shipping.zip}
            onChange={(e) =>
              setShipping({ ...shipping, zip: e.target.value })
            }
            className="input"
            required
          />
        </div>
      </div>

      {/* PAYMENT */}
      <div className="checkoutSection">
        <h3>PAYMENT</h3>

        <div className="cardElement">
          <CardElement 
            options={{
              style: {
                base: {
                  fontSize: '16px',
                  color: '#424770',
                  '::placeholder': {
                    color: '#aab7c4',
                  },
                },
                invalid: {
                  color: '#9e2146',
                },
              },
            }}
          />
        </div>

        {/* <p className="testNote">💳 Test Card: 4242 4242 4242 4242</p>
        <p className="testNote">📅 Expiry: Any future date | 🔐 CVC: Any 3 digits</p> */}
      </div>

      {/* ORDER SUMMARY */}
      <div className="checkoutSection">
        <h3>ORDER SUMMARY</h3>

        {cartItems.map((item) => (
          <div key={item.id} className="orderItem">
            <span>
              {item.name} x {item.quantity} ({item.size}, {item.color})
            </span>
            <span>${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}

        <div className="total">
          <strong>Total:</strong>
          <strong>${cartTotal.toFixed(2)}</strong>
        </div>
      </div>

      {/* ERROR */}
      {error && (
        <div className="error">
          {error}
          {error.includes('expired') && (
            <button 
              onClick={resetPayment}
              style={{ marginLeft: '10px', padding: '5px 10px', cursor: 'pointer' }}
            >
              Try Again
            </button>
          )}
        </div>
      )}

      {/* BUTTON */}
      <button
        type="submit"
        disabled={!stripe || loading}
        className="payBtn"
      >
        {loading ? 'PROCESSING...' : `PAY $${cartTotal.toFixed(2)}`}
      </button>
    </form>
  );
}

function Checkout() {
  const navigate = useNavigate();
  const { cartItems } = useCart();

  if (cartItems.length === 0) {
    return (
      <main>
        <div className="emptyCart">
          <h2>YOUR BAG IS EMPTY</h2>
          <button
            onClick={() => navigate('/products')}
            className="shopBtn"
          >
            CONTINUE SHOPPING
          </button>
        </div>
      </main>
    );
  }

  return (
    <main>
      <div className="checkoutContainer">
        <h1 className="checkoutTitle">CHECKOUT</h1>

        <Elements stripe={stripePromise}>
          <CheckoutForm
            onSuccess={() => {
              alert('Order placed successfully! 🎉');
              navigate('/dashboard');
            }}
          />
        </Elements>
      </div>
    </main>
  );
}

export default Checkout;