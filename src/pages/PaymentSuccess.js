import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

function PaymentSuccess() {
  const navigate = useNavigate();
  const { clearCart } = useCart();

  useEffect(() => {
    // Clear cart when payment is successful
    clearCart();
  }, [clearCart]);

  return (
    <div className="payment-success">
      <h1>Payment Successful! 🎉</h1>
      <p>Thank you for your purchase. Your order has been confirmed.</p>
      <button onClick={() => navigate('/products')}>
        Continue Shopping
      </button>
    </div>
  );
}

export default PaymentSuccess;