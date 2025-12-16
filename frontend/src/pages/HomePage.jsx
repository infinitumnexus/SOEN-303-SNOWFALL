import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { tourService, destinationService } from '../services/api';
import TourCard from '../components/TourCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import '../styles/HomePage.css';

function HomePage() {
  const [featuredTours, setFeaturedTours] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [toursRes, destRes] = await Promise.all([
          tourService.getActiveTours(),
          destinationService.getAllDestinations(),
        ]);
        setFeaturedTours(toursRes.data.slice(0, 3));
        setDestinations(destRes.data.slice(0, 4));
      } catch (err) {
        setError(err.message || 'Failed to load data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <LoadingSpinner message="Loading amazing adventures..." />;
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />;

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="hero-greeting">Karibu!</span>
            Discover the Magic of Kenya
          </h1>
          <p className="hero-subtitle">
            Experience unforgettable safaris, witness the Great Migration, 
            and explore Africa's most breathtaking landscapes.
          </p>
          <div className="hero-cta">
            <Link to="/tours" className="cta-btn primary">
              Explore Safaris
            </Link>
            <Link to="/booking" className="cta-btn secondary">
              Book Now
            </Link>
          </div>
          <div className="hero-features">
            <div className="feature">
              <span>Big Five Safaris</span>
            </div>
            <div className="feature">
              <span>Maasai Mara</span>
            </div>
            <div className="feature">
              <span>Mount Kenya</span>
            </div>
            <div className="feature">
              <span>Coastal Paradise</span>
            </div>
          </div>
        </div>
      </section>

      <section className="destinations-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Top Destinations</h2>
            <p className="section-subtitle">
              Explore Kenya's most iconic wildlife reserves and stunning landscapes
            </p>
          </div>
          <div className="destinations-grid">
            {destinations.map((dest) => (
              <div key={dest.id} className="destination-card">
                <img 
                  src={dest.imageUrl || 'https://images.pexels.com/photos/2343011/pexels-photo-2343011.jpeg'}
                  alt={dest.name}
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800';
                  }}
                />
                <div className="destination-overlay">
                  <h3>{dest.name}</h3>
                  <p>{dest.region}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="featured-tours-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Featured Safari Adventures</h2>
            <p className="section-subtitle">
              Handpicked experiences for the ultimate African adventure
            </p>
          </div>
          <div className="tours-grid">
            {featuredTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
          <div className="section-footer">
            <Link to="/tours" className="view-all-btn">
              View All Tours →
            </Link>
          </div>
        </div>
      </section>

      <section className="why-us-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Why Choose Wantam Tours & Travel?</h2>
          </div>
          <div className="why-us-grid">
            <div className="why-us-card">
              <span className="why-us-icon"></span>
              <h3>Expert Guides</h3>
              <p>Professional Maasai and local guides with decades of experience in Kenya's wildlife reserves.</p>
            </div>
            <div className="why-us-card">
              <span className="why-us-icon"></span>
              <h3>Safe & Secure</h3>
              <p>Your safety is our priority. All tours follow strict safety protocols and travel in well-maintained vehicles.</p>
            </div>
            <div className="why-us-card">
              <span className="why-us-icon"></span>
              <h3>Best Value</h3>
              <p>Competitive prices in Kenyan Shillings (KES) with no hidden costs. What you see is what you pay.</p>
            </div>
            <div className="why-us-card">
              <span className="why-us-icon"></span>
              <h3>Eco-Friendly</h3>
              <p>We support local communities and conservation efforts to protect Kenya's precious wildlife.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready for Your African Adventure?</h2>
          <p>Book your dream safari today and experience the wild beauty of Kenya!</p>
          <Link to="/booking" className="cta-btn primary large">
            Start Planning Your Safari
          </Link>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
