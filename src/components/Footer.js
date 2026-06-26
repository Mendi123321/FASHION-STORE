import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    try {
      const response = await axios.post(
        "http://localhost:5000/newsletter/subscribe",
        { email }
      );

      if (response.data.success) {
        setStatus({ type: 'success', message: 'Subscribed successfully!' });
        setEmail('');
      }
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.response?.data?.message || 'Subscription failed'
      });
    } finally {
      setLoading(false);
      setTimeout(() => setStatus(null), 3000);
    }
  };

  return (
    <footer className="footer">
      <div className="footerContainer">
        <div className="footerContent">

          {/* Brand */}
          <div className="footerSection">
            <h3 className="footerHeading">FASHION STORE</h3>
            <p className="footerText">
              Discover the latest trends in fashion. Quality clothing for every occasion.
            </p>

            
          </div>

          {/* Shop */}
          <div className="footerSection">
            <h3 className="footerHeading">SHOP</h3>
            <ul className="linkList">
              <li><Link to="/products" className="footerLink">All Products</Link></li>
              <li><Link to="/products?category=men" className="footerLink">Men's Fashion</Link></li>
              <li><Link to="/products?category=women" className="footerLink">Women's Fashion</Link></li>
              <li><Link to="/products?category=accessories" className="footerLink">Accessories</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="footerSection">
            <h3 className="footerHeading">SUPPORT</h3>
            <ul className="linkList">
              <li><Link to="/contact" className="footerLink">Contact Us</Link></li>
              <li><Link to="/about" className="footerLink">About Us</Link></li>
              <li><Link to="#" className="footerLink">Shipping Info</Link></li>
              <li><Link to="#" className="footerLink">Returns</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footerSection">
            <h3 className="footerHeading">NEWSLETTER</h3>
            <p className="footerText">Get 10% off your first order!</p>

            <form onSubmit={handleSubscribe} className="newsletterForm">
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="newsletterInput"
                disabled={loading}
              />

              <button
                type="submit"
                className="newsletterButton"
                disabled={loading}
              >
                {loading ? '...' : 'SUBSCRIBE'}
              </button>
            </form>

            {status && (
              <p
                className={`statusMsg ${
                  status.type === 'success' ? 'successMsg' : 'errorMsg'
                }`}
              >
                {status.message}
              </p>
            )}
          </div>
        </div>

        {/* Bottom */}
        <div className="copyright">
          <p>&copy; {currentYear} Fashion Store. All rights reserved.</p>
          <div className="paymentIcons"></div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;