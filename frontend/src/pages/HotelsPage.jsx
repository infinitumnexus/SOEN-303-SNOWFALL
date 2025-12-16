import React, { useState, useEffect, useCallback } from 'react';
import { hotelService } from '../services/api';
import HotelCard from '../components/HotelCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import '../styles/HotelsPage.css';

function HotelsPage() {
  const [hotels, setHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [ratingFilter, setRatingFilter] = useState('');

  const fetchHotels = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await hotelService.getActiveHotels();
      setHotels(response.data);
      setFilteredHotels(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load hotels');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHotels();
  }, [fetchHotels]);

  useEffect(() => {
    let filtered = [...hotels];

    if (searchTerm) {
      filtered = filtered.filter(hotel => 
        hotel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hotel.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (ratingFilter) {
      filtered = filtered.filter(hotel => hotel.starRating >= parseInt(ratingFilter));
    }

    setFilteredHotels(filtered);
  }, [searchTerm, ratingFilter, hotels]);

  if (loading) return <LoadingSpinner message="Loading lodges and hotels..." />;
  if (error) return <ErrorMessage message={error} onRetry={fetchHotels} />;

  return (
    <div className="hotels-page">
      <div className="page-header hotels-header">
        <div className="header-content">
          <h1>Safari Lodges & Hotels</h1>
          <p>Stay in Kenya's finest safari lodges and beach resorts</p>
        </div>
      </div>

      <div className="page-container">
        <div className="hotels-filter">
          <div className="search-wrapper">
            <input
              type="text"
              placeholder="Search by name or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="rating-filter">
            <label>Min Rating:</label>
            <select 
              value={ratingFilter} 
              onChange={(e) => setRatingFilter(e.target.value)}
            >
              <option value="">All Ratings</option>
              <option value="3">3+ Stars</option>
              <option value="4">4+ Stars</option>
              <option value="5">5 Stars</option>
            </select>
          </div>
        </div>

        <div className="hotels-results">
          <div className="results-header">
            <span className="results-count">
              {filteredHotels.length} {filteredHotels.length === 1 ? 'Property' : 'Properties'} Found
            </span>
          </div>

          {filteredHotels.length === 0 ? (
            <div className="no-results">
              <span className="no-results-icon">🏨</span>
              <h3>No hotels found</h3>
              <p>Try adjusting your search criteria</p>
            </div>
          ) : (
            <div className="hotels-grid">
              {filteredHotels.map((hotel) => (
                <HotelCard key={hotel.id} hotel={hotel} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default HotelsPage;
