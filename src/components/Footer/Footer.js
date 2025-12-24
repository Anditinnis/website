import React, { useState } from 'react';
import './Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setEmailError('Invalid email address');
      return;
    }
    setEmailError('');
    // Здесь можно добавить логику подписки
    console.log('Subscribed with email:', email);
    setEmail('');
    alert('Thank you for subscribing!');
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Newsletter Section */}
        <div className="footer-newsletter">
          <h3>Join Our Newsletter</h3>
          <p>We love to surprise our subscribers with occasional gifts.</p>
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError('');
                }}
                className={emailError ? 'error' : ''}
              />
              {emailError && <span className="error-message">{emailError}</span>}
            </div>
            <button type="submit" className="subscribe-btn">
              Subscribe
            </button>
          </form>
        </div>

        {/* Links Sections */}
        <div className="footer-links">
          <div className="footer-column">
            <h4>SUPPORT</h4>
            <ul>
              <li><a href="/faq">FAQ</a></li>
              <li><a href="/contact">Contact</a></li>
              <li><a href="/shipping">Shipping</a></li>
              <li><a href="/returns">Returns</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>COMPANY</h4>
            <ul>
              <li><a href="/about">About us</a></li>
              <li><a href="/careers">Careers</a></li>
              <li><a href="/terms">Terms of use</a></li>
              <li><a href="/privacy">Privacy Policy</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>SHOP</h4>
            <ul>
              <li><a href="/account">My Account</a></li>
              <li><a href="/checkout">Checkout</a></li>
              <li><a href="/cart">Cart</a></li>
              <li><a href="/shop">Shop</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>ACCEPTED PAYMENTS</h4>
            <div className="payment-methods">
              <div className="payment-icon">💳</div>
              <div className="payment-icon">📱</div>
              <div className="payment-icon">🔒</div>
              <div className="payment-icon">💰</div>
            </div>
            <p className="channel-description">
              DevCut is a YouTube channel for practical project-based learning.
            </p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <div className="footer-copyright">
            <p>&copy; 2023 DevCut. All rights reserved.</p>
          </div>
          <div className="footer-social">
            <a href="#" aria-label="YouTube">📺</a>
            <a href="#" aria-label="Twitter">🐦</a>
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="GitHub">💻</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;