import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { tourService, hotelService, bookingService } from '../services/api';
import { useBooking } from '../context/BookingContext';
import HotelCard from '../components/HotelCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import '../styles/BookingPage.css';

function BookingPage() {
  const navigate = useNavigate();
  const { 
    selectedTour, 
    selectedHotel,
    setSelectedTour, 
    setSelectedHotel,
    setConfirmedBooking 
  } = useBooking();

  const [tours, setTours] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    tourId: selectedTour?.id || '',
    hotelId: selectedHotel?.id || '',
    startDate: null,
    endDate: null,
    numberOfGuests: 1,
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    nationality: 'Kenyan',
    specialRequests: '',
  });

  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [toursRes, hotelsRes] = await Promise.all([
          tourService.getActiveTours(),
          hotelService.getActiveHotels(),
        ]);
        setTours(toursRes.data);
        setHotels(hotelsRes.data);
      } catch (err) {
        setError('Failed to load booking data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (selectedTour) {
      setFormData(prev => ({ ...prev, tourId: selectedTour.id }));
    }
  }, [selectedTour]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleTourSelect = (tourId) => {
    const tour = tours.find(t => t.id === parseInt(tourId));
    setSelectedTour(tour);
    setFormData(prev => ({ ...prev, tourId }));
  };

  const handleHotelSelect = (hotel) => {
    if (selectedHotel?.id === hotel.id) {
      setSelectedHotel(null);
      setFormData(prev => ({ ...prev, hotelId: '' }));
    } else {
      setSelectedHotel(hotel);
      setFormData(prev => ({ ...prev, hotelId: hotel.id }));
    }
  };

  const validateStep = (currentStep) => {
    const errors = {};
    
    if (currentStep === 1) {
      if (!formData.tourId) errors.tourId = 'Please select a tour';
      if (!formData.startDate) errors.startDate = 'Please select a start date';
      if (!formData.endDate) errors.endDate = 'Please select an end date';
      if (formData.startDate && formData.endDate && formData.startDate >= formData.endDate) {
        errors.endDate = 'End date must be after start date';
      }
      if (!formData.numberOfGuests || formData.numberOfGuests < 1) {
        errors.numberOfGuests = 'At least 1 guest required';
      }
    }
    
    if (currentStep === 3) {
      if (!formData.firstName.trim()) errors.firstName = 'First name is required';
      if (!formData.lastName.trim()) errors.lastName = 'Last name is required';
      if (!formData.email.trim()) errors.email = 'Email is required';
      else if (!/\S+@\S+\.\S+/.test(formData.email)) errors.email = 'Invalid email format';
      if (!formData.phoneNumber.trim()) errors.phoneNumber = 'Phone number is required';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep(step)) {
      setStep(prev => prev + 1);
    }
  };

  const handlePrevStep = () => {
    setStep(prev => prev - 1);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const calculateTotal = () => {
    if (!selectedTour || !formData.numberOfGuests) return 0;
    return selectedTour.pricePerPerson * formData.numberOfGuests;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep(3)) return;

    try {
      setSubmitting(true);
      setError(null);

      const bookingData = {
        tourId: parseInt(formData.tourId),
        hotelId: formData.hotelId ? parseInt(formData.hotelId) : null,
        startDate: formData.startDate.toISOString().split('T')[0],
        endDate: formData.endDate.toISOString().split('T')[0],
        numberOfGuests: parseInt(formData.numberOfGuests),
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        nationality: formData.nationality,
        specialRequests: formData.specialRequests,
      };

      const response = await bookingService.createBooking(bookingData);
      setConfirmedBooking(response.data);
      navigate('/booking/confirmation');
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner message="Preparing your booking..." />;

  return (
    <div className="booking-page">
      <div className="page-header booking-header">
        <div className="header-content">
          <h1>Book Your Safari Adventure</h1>
          <p>Complete your booking in just a few steps</p>
        </div>
      </div>

      <div className="booking-container">
        <div className="booking-progress">
          <div className={`progress-step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
            <span className="step-number">1</span>
            <span className="step-label">Tour & Dates</span>
          </div>
          <div className={`progress-step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
            <span className="step-number">2</span>
            <span className="step-label">Accommodation</span>
          </div>
          <div className={`progress-step ${step >= 3 ? 'active' : ''}`}>
            <span className="step-number">3</span>
            <span className="step-label">Your Details</span>
          </div>
        </div>

        {error && <ErrorMessage message={error} />}

        <form onSubmit={handleSubmit} className="booking-form">
          {step === 1 && (
            <div className="booking-step">
              <h2>Select Your Safari & Dates</h2>
              
              <div className="form-group">
                <label htmlFor="tourId">Choose Your Safari *</label>
                <select
                  id="tourId"
                  name="tourId"
                  value={formData.tourId}
                  onChange={(e) => handleTourSelect(e.target.value)}
                  className={formErrors.tourId ? 'error' : ''}
                >
                  <option value="">-- Select a Safari Tour --</option>
                  {tours.map(tour => (
                    <option key={tour.id} value={tour.id}>
                      {tour.name} - {formatPrice(tour.pricePerPerson)}/person ({tour.durationDays} days)
                    </option>
                  ))}
                </select>
                {formErrors.tourId && <span className="error-text">{formErrors.tourId}</span>}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Start Date *</label>
                  <DatePicker
                    selected={formData.startDate}
                    onChange={(date) => setFormData(prev => ({ ...prev, startDate: date }))}
                    minDate={new Date()}
                    dateFormat="dd/MM/yyyy"
                    placeholderText="Select start date"
                    className={`date-picker ${formErrors.startDate ? 'error' : ''}`}
                  />
                  {formErrors.startDate && <span className="error-text">{formErrors.startDate}</span>}
                </div>

                <div className="form-group">
                  <label>End Date *</label>
                  <DatePicker
                    selected={formData.endDate}
                    onChange={(date) => setFormData(prev => ({ ...prev, endDate: date }))}
                    minDate={formData.startDate || new Date()}
                    dateFormat="dd/MM/yyyy"
                    placeholderText="Select end date"
                    className={`date-picker ${formErrors.endDate ? 'error' : ''}`}
                  />
                  {formErrors.endDate && <span className="error-text">{formErrors.endDate}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="numberOfGuests">Number of Guests *</label>
                <input
                  type="number"
                  id="numberOfGuests"
                  name="numberOfGuests"
                  min="1"
                  max={selectedTour?.maxGroupSize || 20}
                  value={formData.numberOfGuests}
                  onChange={handleInputChange}
                  className={formErrors.numberOfGuests ? 'error' : ''}
                />
                {formErrors.numberOfGuests && <span className="error-text">{formErrors.numberOfGuests}</span>}
              </div>

              <div className="step-actions">
                <button type="button" className="btn-next" onClick={handleNextStep}>
                  Continue to Accommodation →
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="booking-step">
              <h2>Choose Accommodation (Optional)</h2>
              <p className="step-description">
                Select a lodge or hotel for your safari experience. This is optional - you can skip if accommodation is included in your tour.
              </p>

              <div className="hotels-selection">
                {hotels.map(hotel => (
                  <HotelCard 
                    key={hotel.id} 
                    hotel={hotel}
                    onSelect={handleHotelSelect}
                    isSelected={selectedHotel?.id === hotel.id}
                  />
                ))}
              </div>

              <div className="step-actions">
                <button type="button" className="btn-prev" onClick={handlePrevStep}>
                  ← Back
                </button>
                <button type="button" className="btn-next" onClick={handleNextStep}>
                  Continue to Your Details →
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="booking-step">
              <h2>Your Details</h2>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">First Name *</label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className={formErrors.firstName ? 'error' : ''}
                  />
                  {formErrors.firstName && <span className="error-text">{formErrors.firstName}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="lastName">Last Name *</label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className={formErrors.lastName ? 'error' : ''}
                  />
                  {formErrors.lastName && <span className="error-text">{formErrors.lastName}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={formErrors.email ? 'error' : ''}
                  />
                  {formErrors.email && <span className="error-text">{formErrors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="phoneNumber">Phone Number *</label>
                  <input
                    type="tel"
                    id="phoneNumber"
                    name="phoneNumber"
                    placeholder="+254 7XX XXX XXX"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    className={formErrors.phoneNumber ? 'error' : ''}
                  />
                  {formErrors.phoneNumber && <span className="error-text">{formErrors.phoneNumber}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="nationality">Nationality</label>
                <select
                  id="nationality"
                  name="nationality"
                  value={formData.nationality}
                  onChange={handleInputChange}
                >
                  <option value="Kenyan">Kenyan</option>
                  <option value="American">American</option>
                  <option value="British">British</option>
                  <option value="German">German</option>
                  <option value="French">French</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="specialRequests">Special Requests</label>
                <textarea
                  id="specialRequests"
                  name="specialRequests"
                  rows="3"
                  placeholder="Any dietary requirements, accessibility needs, or special occasions..."
                  value={formData.specialRequests}
                  onChange={handleInputChange}
                />
              </div>

              <div className="booking-summary">
                <h3>Booking Summary</h3>
                <div className="summary-item">
                  <span>Safari:</span>
                  <span>{selectedTour?.name || 'Not selected'}</span>
                </div>
                {selectedHotel && (
                  <div className="summary-item">
                    <span>Accommodation:</span>
                    <span>{selectedHotel.name}</span>
                  </div>
                )}
                <div className="summary-item">
                  <span>Dates:</span>
                  <span>
                    {formData.startDate?.toLocaleDateString()} - {formData.endDate?.toLocaleDateString()}
                  </span>
                </div>
                <div className="summary-item">
                  <span>Guests:</span>
                  <span>{formData.numberOfGuests}</span>
                </div>
                <div className="summary-total">
                  <span>Total:</span>
                  <span>{formatPrice(calculateTotal())}</span>
                </div>
              </div>

              <div className="step-actions">
                <button type="button" className="btn-prev" onClick={handlePrevStep}>
                  ← Back
                </button>
                <button type="submit" className="btn-submit" disabled={submitting}>
                  {submitting ? 'Processing...' : 'Confirm Booking'}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default BookingPage;
