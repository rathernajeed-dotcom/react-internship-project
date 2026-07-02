import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-container">
      <div className="hero-image-wrapper">
        <img 
          src="https://zerodha.com/static/images/landing.png" 
          alt="Invest in everything dashboard illustration" 
        />
      </div>

      <h1 className="hero-title">Invest in everything</h1>
      
      <p className="hero-subtitle">
        Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.
      </p>

      <Link to="/signup" className="hero-btn">
        Sign up for free
      </Link>
    </section>
  );
};

export default Hero;