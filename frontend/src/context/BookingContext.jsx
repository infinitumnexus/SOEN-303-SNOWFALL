import React, { createContext, useContext, useState, useReducer } from 'react';

const BookingContext = createContext();

const initialState = {
  selectedTour: null,
  selectedHotel: null,
  bookingDetails: {
    startDate: null,
    endDate: null,
    numberOfGuests: 1,
    specialRequests: '',
  },
  customerInfo: {
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    nationality: '',
  },
  confirmedBooking: null,
};

function bookingReducer(state, action) {
  switch (action.type) {
    case 'SET_TOUR':
      return { ...state, selectedTour: action.payload };
    case 'SET_HOTEL':
      return { ...state, selectedHotel: action.payload };
    case 'SET_BOOKING_DETAILS':
      return { ...state, bookingDetails: { ...state.bookingDetails, ...action.payload } };
    case 'SET_CUSTOMER_INFO':
      return { ...state, customerInfo: { ...state.customerInfo, ...action.payload } };
    case 'SET_CONFIRMED_BOOKING':
      return { ...state, confirmedBooking: action.payload };
    case 'RESET_BOOKING':
      return initialState;
    default:
      return state;
  }
}

export function BookingProvider({ children }) {
  const [state, dispatch] = useReducer(bookingReducer, initialState);

  const setSelectedTour = (tour) => dispatch({ type: 'SET_TOUR', payload: tour });
  const setSelectedHotel = (hotel) => dispatch({ type: 'SET_HOTEL', payload: hotel });
  const setBookingDetails = (details) => dispatch({ type: 'SET_BOOKING_DETAILS', payload: details });
  const setCustomerInfo = (info) => dispatch({ type: 'SET_CUSTOMER_INFO', payload: info });
  const setConfirmedBooking = (booking) => dispatch({ type: 'SET_CONFIRMED_BOOKING', payload: booking });
  const resetBooking = () => dispatch({ type: 'RESET_BOOKING' });

  const value = {
    ...state,
    setSelectedTour,
    setSelectedHotel,
    setBookingDetails,
    setCustomerInfo,
    setConfirmedBooking,
    resetBooking,
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
}

export default BookingContext;
