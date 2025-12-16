import axios from 'axios';

const api = axios.create({
  baseURL: '',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const tourService = {
  getAllTours: () => api.get('/api/tours'),
  getActiveTours: () => api.get('/api/tours/active'),
  getTourById: (id) => api.get(`/api/tours/${id}`),
  searchTours: (name) => api.get(`/api/tours/search?name=${name}`),
  getToursByPriceRange: (minPrice, maxPrice) => 
    api.get(`/api/tours/price-range?minPrice=${minPrice}&maxPrice=${maxPrice}`),
  getToursByDuration: (days) => api.get(`/api/tours/duration/${days}`),
};

export const destinationService = {
  getAllDestinations: () => api.get('/api/destinations'),
  getDestinationById: (id) => api.get(`/api/destinations/${id}`),
};

export const hotelService = {
  getAllHotels: () => api.get('/api/hotels'),
  getActiveHotels: () => api.get('/api/hotels/active'),
  getHotelById: (id) => api.get(`/api/hotels/${id}`),
  searchByLocation: (location) => api.get(`/api/hotels/search/location?location=${location}`),
  getHotelRooms: (hotelId) => api.get(`/api/hotels/${hotelId}/rooms`),
};

export const bookingService = {
  createBooking: (bookingData) => api.post('/api/bookings', bookingData),
  getBookingByReference: (reference) => api.get(`/api/bookings/reference/${reference}`),
  getBookingsByEmail: (email) => api.get(`/api/bookings/email/${email}`),
  confirmBooking: (id) => api.put(`/api/bookings/${id}/confirm`),
  cancelBooking: (id) => api.put(`/api/bookings/${id}/cancel`),
};

export default api;
