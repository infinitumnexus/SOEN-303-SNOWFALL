import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { tourService } from '../services/api';
import { useBooking } from '../context/BookingContext';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import '../styles/TourDetailPage.css';

function TourDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setSelectedTour } = useBooking();
  const [tour, setTour] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTour = async () => {
      try {
        setLoading(true);
        const response = await tourService.getTourById(id);
        setTour(response.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load tour details');
      } finally {
        setLoading(false);
      }
    };
    fetchTour();
  }, [id]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleBookNow = () => {
    setSelectedTour(tour);
    navigate('/booking');
  };

  if (loading) return <LoadingSpinner message="Loading tour details..." />;
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />;
  if (!tour) return <ErrorMessage message="Tour not found" />;

  return (
    <div className="tour-detail-page">
      <div className="tour-hero">
        <img 
          src={tour.imageUrl || 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800'} 
          alt={tour.name}
          className="tour-hero-image"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800';
          }}
        />
        <div className="tour-hero-overlay">
          <div className="tour-hero-content">
            <span className="tour-badge">{tour.difficulty || 'Moderate'}</span>
            <h1>{tour.name}</h1>
            <div className="tour-quick-info">
              <span>📅 {tour.durationDays} Days</span>
              <span>👥 Max {tour.maxGroupSize} guests</span>
            </div>
          </div>
        </div>
      </div>

      <div className="tour-content">
        <div className="tour-main">
          <section className="tour-section">
            <h2>About This Safari</h2>
            <p className="tour-description">{tour.description}</p>
          </section>

          {tour.destinations && tour.destinations.length > 0 && (
            <section className="tour-section">
              <h2>Destinations</h2>
              <div className="destinations-list">
                {tour.destinations.map((dest) => (
                  <div key={dest.id} className="destination-item">
                    <img 
                      src={dest.imageUrl || 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400'} 
                      alt={dest.name}
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400';
                      }}
                    />
                    <div className="destination-info">
                      <h3>{dest.name}</h3>
                      <p>{dest.region}</p>
                      <span className="highlights">{dest.highlights}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {tour.highlights && tour.highlights.length > 0 && (
            <section className="tour-section">
              <h2>Tour Highlights</h2>
              <ul className="highlights-list">
                {tour.highlights.map((highlight, index) => (
                  <li key={index}>
                    <span className="highlight-icon">✓</span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {tour.inclusions && (
            <section className="tour-section">
              <h2>What's Included</h2>
              <div className="inclusions-list">
                {tour.inclusions.split(',').map((item, index) => (
                  <span key={index} className="inclusion-item">
                    ✓ {item.trim()}
                  </span>
                ))}
              </div>
            </section>
          )}

          {tour.exclusions && (
            <section className="tour-section">
              <h2>What's Not Included</h2>
              <div className="exclusions-list">
                {tour.exclusions.split(',').map((item, index) => (
                  <span key={index} className="exclusion-item">
                    ✗ {item.trim()}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="tour-sidebar">
          <div className="booking-card">
            <div className="price-display">
              <span className="price-label">Price per person</span>
              <span className="price-value">{formatPrice(tour.pricePerPerson)}</span>
            </div>
            
            <div className="tour-quick-details">
              <div className="detail-row">
                <span className="detail-label">Duration</span>
                <span className="detail-value">{tour.durationDays} Days</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Group Size</span>
                <span className="detail-value">Max {tour.maxGroupSize}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Difficulty</span>
                <span className="detail-value">{tour.difficulty || 'Moderate'}</span>
              </div>
            </div>

            <button className="book-now-btn" onClick={handleBookNow}>
              Book This Safari
            </button>

            <p className="booking-note">
              Secure booking + Free cancellation up to 7 days before
            </p>
          </div>

          <div className="help-card">
            <h3>Need Help?</h3>
            <p>Our safari experts are here to help you plan your perfect adventure.</p>
            <p className="contact-info">
              📞 +254 700 123 456<br />
              ✉️ info@wantam.safaris.org
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default TourDetailPage;
