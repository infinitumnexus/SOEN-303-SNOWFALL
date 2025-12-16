import React from 'react';
import '../styles/HotelCard.css';

function HotelCard({ hotel, onSelect, isSelected }) {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const renderStars = (rating) => {
    return '⭐'.repeat(rating || 0);
  };

  const getLowestPrice = () => {
    if (hotel.rooms && hotel.rooms.length > 0) {
      const prices = hotel.rooms.map(room => room.pricePerNight);
      return Math.min(...prices);
    }
    return null;
  };

  return (
    <div className={`hotel-card ${isSelected ? 'selected' : ''}`}>
      <div className="hotel-card-image">
        <img 
          src={hotel.imageUrl || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800'} 
          alt={hotel.name}
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800';
          }}
        />
        <div className="hotel-rating">
          {renderStars(hotel.starRating)}
        </div>
      </div>
      
      <div className="hotel-card-content">
        <h3 className="hotel-card-title">{hotel.name}</h3>
        
        <div className="hotel-location">
          <span>{hotel.location}</span>
        </div>
        
        <p className="hotel-card-description">
          {hotel.description?.substring(0, 100)}
          {hotel.description?.length > 100 ? '...' : ''}
        </p>
        
        {hotel.amenities && (
          <div className="hotel-amenities">
            {hotel.amenities.split(',').slice(0, 4).map((amenity, index) => (
              <span key={index} className="amenity-tag">
                {amenity.trim()}
              </span>
            ))}
          </div>
        )}
        
        <div className="hotel-card-footer">
          {getLowestPrice() && (
            <div className="hotel-price">
              <span className="price-label">From</span>
              <span className="price-value">{formatPrice(getLowestPrice())}</span>
              <span className="price-unit">/night</span>
            </div>
          )}
          
          {onSelect && (
            <button 
              className={`hotel-select-btn ${isSelected ? 'selected' : ''}`}
              onClick={() => onSelect(hotel)}
            >
              {isSelected ? 'Selected ✓' : 'Select'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default HotelCard;
