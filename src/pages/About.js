import React from 'react';
import './About.css';

function About() {

  const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000"; // change if your backend runs on another port

  return (
    <main className="aboutPage">

      {/* Hero Section */}
      <section className="aboutHero">
        <img
          src={`${API_URL}/images/Banner.jpg`}
          alt="Fashion Store Banner"
        />
        <div className="heroOverlay">
          <h1>ABOUT US</h1>
          <p>Style, Quality, and Confidence Since 2020</p>
        </div>
      </section>

      <div className="aboutContainer">

        {/* Story Section */}
        <section className="aboutSection">
          <div className="aboutText">
            <h2>Our Story</h2>
            <p>
              Founded in 2020, Fashion Store is your destination for trendy,
              high-quality clothing. We believe fashion should be accessible to
              everyone.
            </p>

            <p>
              Over the years, we have grown into a trusted brand for customers
              who value both style and comfort, offering collections that suit
              different tastes, seasons, and occasions.
            </p>
          </div>

          <div className="aboutImage">
            <img
              src={`${API_URL}/images/Team.jpg`}
              alt="Fashion Team"
            />
          </div>
        </section>

        {/* Mission Section */}
        <section className="missionSection">
          <h2>Our Mission</h2>

          <p>
            To provide stylish, comfortable clothing that makes you feel
            confident. We source sustainable materials and work with ethical
            manufacturers.
          </p>

          <p>
            We are dedicated to continuously improving our designs and services
            to meet customer needs while maintaining affordability and quality.
          </p>
        </section>

        {/* Features Section */}
        <section className="featuresSection">
          <h2>Why Choose Us</h2>

          <div className="featureCards">

            <div className="card">
              <span></span>
              <h3>Premium Quality</h3>
              <p>Carefully selected materials and modern designs.</p>
            </div>

            <div className="card">
              <span></span>
              <h3>Free Shipping</h3>
              <p>Free shipping on orders over $50.</p>
            </div>

            <div className="card">
              <span></span>
              <h3>Easy Returns</h3>
              <p>30-day hassle-free return policy.</p>
            </div>

            <div className="card">
              <span></span>
              <h3>24/7 Support</h3>
              <p>Friendly customer support whenever you need help.</p>
            </div>

          </div>
        </section>

      </div>
    </main>
  );
}

export default About;