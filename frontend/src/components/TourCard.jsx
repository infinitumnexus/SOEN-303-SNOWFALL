import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/TourCard.css';

function TourCard({ tour }) {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'easy': return 'difficulty-easy';
      case 'moderate': return 'difficulty-moderate';
      case 'challenging': return 'difficulty-challenging';
      default: return 'difficulty-moderate';
    }
  };

  return (
    <div className="tour-card">
      <div className="tour-card-image">
        <img 
          src={tour.imageUrl || 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800'} 
          alt={tour.name}
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800';
          }}
        />
        <div className="tour-card-badge">
          <span className={`difficulty ${getDifficultyColor(tour.difficulty)}`}>
            {tour.difficulty || 'Moderate'}
          </span>
        </div>
      </div>
      
      <div className="tour-card-content">
        <h3 className="tour-card-title">{tour.name}</h3>
        
        <p className="tour-card-description">
          {tour.description?.substring(0, 120)}
          {tour.description?.length > 120 ? '...' : ''}
        </p>
        
        <div className="tour-card-details">
          <div className="tour-detail">
            <span className="detail-icon">📅</span>
            <span>{tour.durationDays} Days</span>
          </div>
          <div className="tour-detail">
            <span className="detail-icon">👥</span>
            <span>Max {tour.maxGroupSize} guests</span>
          </div>
        </div>
        
        {tour.destinations && tour.destinations.length > 0 && (
          <div className="tour-destinations">
            {tour.destinations.slice(0, 2).map((dest, index) => (
              <span key={dest.id || index} className="destination-tag">
                 {dest.name}
              </span>
            ))}
          </div>
        )}
        
        <div className="tour-card-footer">
          <div className="tour-price">
            <span className="price-label">From</span>
            <span className="price-value">{formatPrice(tour.pricePerPerson)}</span>
            <span className="price-unit">per person</span>
          </div>
          
          <Link to={`/tours/${tour.id}`} className="tour-card-btn">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}

export default TourCard;
