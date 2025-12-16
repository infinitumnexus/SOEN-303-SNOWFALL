import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3 className="footer-title">
              Wantam Tours & Travel
          </h3>
          <p className="footer-description">
            Experience the magic of Africa with Kenya's premier safari operator. 
            From the Great Migration to pristine beaches, we create unforgettable adventures.
          </p>
          <p className="footer-swahili">
            <em>"An experience like no other!"</em>
          </p>
        </div>

        <div className="footer-section">
          <h4 className="footer-subtitle">Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/tours">Safari Tours</Link></li>
            <li><Link to="/hotels">Lodges & Hotels</Link></li>
            <li><Link to="/booking">Book Now</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4 className="footer-subtitle">Popular Destinations</h4>
          <ul className="footer-links">
            <li>Maasai Mara</li>
            <li>Amboseli National Park</li>
            <li>Tsavo National Park</li>
            <li>Diani Beach</li>
            <li>Lake Nakuru</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4 className="footer-subtitle">Contact Us</h4>
          <ul className="footer-contact">
            <li>Nairobi, Kenya</li>
            <li>+254 700 123 456</li>
            <li>info@wantam.safaris.org</li>
          </ul>
          <div className="footer-currency">
            <span>*Prices are exclusively in KES (Kenyan Shilling)</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2025 Safari Kenya Booking. All rights reserved. | Terms & Conditions apply</p>
      </div>
    </footer>
  );
}

export default Footer;
