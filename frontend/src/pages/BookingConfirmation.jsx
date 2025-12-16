import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import '../styles/BookingConfirmation.css';

function BookingConfirmation() {
  const navigate = useNavigate();
  const { confirmedBooking, selectedTour, selectedHotel, resetBooking } = useBooking();

  useEffect(() => {
    if (!confirmedBooking) {
      navigate('/booking');
    }
  }, [confirmedBooking, navigate]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-KE', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const handleNewBooking = () => {
    resetBooking();
    navigate('/tours');
  };

  if (!confirmedBooking) return null;

  return (
    <div className="confirmation-page">
      <div className="confirmation-container">
        <div className="confirmation-header">
          <div className="success-icon">✓</div>
          <h1>Success!</h1>
          <p className="success-message">Your safari booking has been confirmed!</p>
        </div>

        <div className="confirmation-card">
          <div className="booking-reference">
            <span className="label">Booking Reference</span>
            <span className="reference">{confirmedBooking.bookingReference}</span>
          </div>

          <div className="confirmation-details">
            <h3>Booking Details</h3>
            
            <div className="detail-group">
              <div className="detail-row">
                <span className="detail-label">Safari Tour:</span>
                <span className="detail-value">{selectedTour?.name || `Tour #${confirmedBooking.tourId}`}</span>
              </div>
              
              {selectedHotel && (
                <div className="detail-row">
                  <span className="detail-label">Accommodation:</span>
                  <span className="detail-value">{selectedHotel.name}</span>
                </div>
              )}
              
              <div className="detail-row">
                <span className="detail-label">Start Date:</span>
                <span className="detail-value">{formatDate(confirmedBooking.startDate)}</span>
              </div>
              
              <div className="detail-row">
                <span className="detail-label">End Date:</span>
                <span className="detail-value">{formatDate(confirmedBooking.endDate)}</span>
              </div>
              
              <div className="detail-row">
                <span className="detail-label">Number of Guests:</span>
                <span className="detail-value">{confirmedBooking.numberOfGuests}</span>
              </div>
              
              <div className="detail-row">
                <span className="detail-label">Status:</span>
                <span className="detail-value status-badge">{confirmedBooking.status}</span>
              </div>
            </div>

            <div className="detail-group customer-info">
              <h4>Customer Information</h4>
              <div className="detail-row">
                <span className="detail-label">Name:</span>
                <span className="detail-value">
                  {confirmedBooking.customer?.firstName} {confirmedBooking.customer?.lastName}
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Email:</span>
                <span className="detail-value">{confirmedBooking.customer?.email}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Phone:</span>
                <span className="detail-value">{confirmedBooking.customer?.phoneNumber}</span>
              </div>
            </div>

            <div className="total-section">
              <span className="total-label">Total Amount:</span>
              <span className="total-amount">{formatPrice(confirmedBooking.totalPrice)}</span>
            </div>
          </div>

          {confirmedBooking.specialRequests && (
            <div className="special-requests">
              <h4>Special Requests</h4>
              <p>{confirmedBooking.specialRequests}</p>
            </div>
          )}
        </div>

        <div className="confirmation-info">
          <div className="info-card">
            <span className="info-icon">📧</span>
            <p>A confirmation email has been sent to <strong>{confirmedBooking.customer?.email}</strong></p>
          </div>
          
          <div className="info-card">
            <span className="info-icon">📞</span>
            <p>Our team will contact you within 24 hours to confirm your booking details.</p>
          </div>
          
          <div className="info-card">
            <span className="info-icon">💳</span>
            <p>Payment can be made via M-Pesa, bank transfer, or card. Details will be sent via email.</p>
          </div>
        </div>

        <div className="confirmation-actions">
          <button onClick={handleNewBooking} className="btn-secondary">
            Book Another Safari
          </button>
          <Link to="/" className="btn-primary">
            Back to Home
          </Link>
        </div>

        <div className="confirmation-footer">
          <p>Questions? Contact us at:</p>
          <p className="contact-info">
            📞 +254 700 123 456 | ✉️ info@wantam.safari.org
          </p>
          <p className="swahili-goodbye">Thank you for choosing Wantam Tours & Travel</p>
        </div>
      </div>
    </div>
  );
}

export default BookingConfirmation;
