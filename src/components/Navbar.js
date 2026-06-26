import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import './Navbar.css';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const { logout, isAuthenticated } = useAuth();
  const { cartCount, openCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768 && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMenuOpen]);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">

        <Link to="/" className="logo" onClick={() => setIsMenuOpen(false)}>
          <span className="logoIcon"></span>
          <span>MENDI'S FASHION STORE</span>
        </Link>

        {/* Desktop Navigation */}
        {!isMobile && (
          <div className="desktopNav">
            <Link to="/" className="navLink">HOME</Link>
            <Link to="/products" className="navLink">SHOP</Link>
            <Link to="/about" className="navLink">ABOUT</Link>
            <Link to="/contact" className="navLink">CONTACT</Link>

            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="navLink">ACCOUNT</Link>
                <button onClick={handleLogout} className="logoutBtn">LOGOUT</button>
              </>
            ) : (
              <>
                <Link to="/login" className="navLink">LOGIN</Link>
                <Link to="/register" className="registerBtn">SIGN UP</Link>
              </>
            )}

            <button onClick={openCart} className="cartBtn">
              🛒({cartCount})
            </button>
          </div>
        )}

        {/* Mobile Button */}
        {isMobile && (
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="burgerBtn"
          >
            <span className="burgerLine" />
            <span className="burgerLine" />
            <span className="burgerLine" />
          </button>
        )}
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && isMobile && (
        <div className="mobileMenu">
          <Link to="/" className="mobileLink" onClick={() => setIsMenuOpen(false)}>HOME</Link>
          <Link to="/products" className="mobileLink" onClick={() => setIsMenuOpen(false)}>SHOP</Link>
          <Link to="/about" className="mobileLink" onClick={() => setIsMenuOpen(false)}>ABOUT</Link>
          <Link to="/contact" className="mobileLink" onClick={() => setIsMenuOpen(false)}>CONTACT</Link>

          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="mobileLink" onClick={() => setIsMenuOpen(false)}>ACCOUNT</Link>
              <button onClick={handleLogout} className="mobileLogoutBtn">LOGOUT</button>
            </>
          ) : (
            <>
              <Link to="/login" className="mobileLink" onClick={() => setIsMenuOpen(false)}>LOGIN</Link>
              <Link to="/register" className="mobileRegisterBtn" onClick={() => setIsMenuOpen(false)}>SIGN UP</Link>
            </>
          )}

          <button onClick={openCart} className="mobileCartBtn">
            🛒 BAG ({cartCount})
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;