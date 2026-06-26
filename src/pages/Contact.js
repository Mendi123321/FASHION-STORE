import React, { useState } from 'react';
import axios from 'axios';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const API_URL =
    process.env.REACT_APP_API_URL || 'http://localhost:5000';

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    if (!formData.name || !formData.email || !formData.message) {
      setStatus({
        type: 'error',
        message: 'Please fill in all required fields.'
      });
      setIsSubmitting(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus({
        type: 'error',
        message: 'Please enter a valid email address.'
      });
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await axios.post(`${API_URL}/contact`, formData);

      if (response.data.success) {
        setStatus({
          type: 'success',
          message: "Message sent! We'll get back to you soon."
        });

        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        });
      } else {
        throw new Error(response.data.message);
      }
    } catch (error) {
      if (error.response) {
        setStatus({
          type: 'error',
          message:
            error.response.data?.message ||
            'Server error. Please try again.'
        });
      } else if (error.request) {
        setStatus({
          type: 'error',
          message:
            'Cannot connect to server. Please make sure backend is running.'
        });
      } else {
        setStatus({
          type: 'error',
          message: 'Failed to send message. Please try again later.'
        });
      }
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setStatus(null), 5000);
    }
  };

  return (
    <main>
      <div className="contactContainer">
        <h1 className="contactTitle">CONTACT US</h1>
        <p className="contactSubtitle">
          Have questions? We'd love to hear from you.
        </p>

        <div className="contactGrid">
          {/* Form */}
          <div className="formContainer">
            {status && (
              <div
                className={`statusMessage ${
                  status.type === 'success'
                    ? 'successMessage'
                    : 'errorMessage'
                }`}
              >
                {status.message}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your Name *"
                value={formData.name}
                onChange={handleChange}
                disabled={isSubmitting}
                className="input"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email *"
                value={formData.email}
                onChange={handleChange}
                disabled={isSubmitting}
                className="input"
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                disabled={isSubmitting}
                className="input"
              />

              <textarea
                name="message"
                placeholder="Your Message *"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                disabled={isSubmitting}
                className="textarea"
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className={`button ${
                  isSubmitting ? 'buttonDisabled' : ''
                }`}
              >
                {isSubmitting ? 'SENDING...' : 'SEND MESSAGE'}
              </button>
            </form>
          </div>

          {/* Info */}
          <div className="infoContainer">
            <h3>STORE HOURS</h3>
            <p>Monday - Friday: 10am - 8pm</p>
            <p>Saturday: 11am - 6pm</p>
            <p>Sunday: Closed</p>

            <h3>LOCATION</h3>
            <p>123 Fashion Avenue</p>
            <p>Fashion Store, Buea</p>

            <h3>EMAIL</h3>
            <p>mendiprisca2@gmail.com</p>

            <h3>PHONE</h3>
            <p>679 769 716</p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Contact;