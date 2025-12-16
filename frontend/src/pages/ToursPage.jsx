import React, { useState, useEffect, useCallback } from 'react';
import { tourService } from '../services/api';
import TourCard from '../components/TourCard';
import SearchFilter from '../components/SearchFilter';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import '../styles/ToursPage.css';

function ToursPage() {
  const [tours, setTours] = useState([]);
  const [filteredTours, setFilteredTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTours = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await tourService.getActiveTours();
      setTours(response.data);
      setFilteredTours(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load tours');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTours();
  }, [fetchTours]);

  const handleSearch = async (searchTerm) => {
    if (!searchTerm.trim()) {
      setFilteredTours(tours);
      return;
    }
    try {
      const response = await tourService.searchTours(searchTerm);
      setFilteredTours(response.data);
    } catch (err) {
      setFilteredTours(tours.filter(tour => 
        tour.name.toLowerCase().includes(searchTerm.toLowerCase())
      ));
    }
  };

  const handleFilter = (filters) => {
    let filtered = [...tours];

    if (filters.minPrice) {
      filtered = filtered.filter(tour => tour.pricePerPerson >= parseFloat(filters.minPrice));
    }
    if (filters.maxPrice) {
      filtered = filtered.filter(tour => tour.pricePerPerson <= parseFloat(filters.maxPrice));
    }
    if (filters.duration) {
      filtered = filtered.filter(tour => tour.durationDays >= parseInt(filters.duration));
    }
    if (filters.difficulty) {
      filtered = filtered.filter(tour => 
        tour.difficulty?.toLowerCase() === filters.difficulty.toLowerCase()
      );
    }

    setFilteredTours(filtered);
  };

  if (loading) return <LoadingSpinner message="Loading safari adventures..." />;
  if (error) return <ErrorMessage message={error} onRetry={fetchTours} />;

  return (
    <div className="tours-page">
      <div className="page-header">
        <div className="header-content">
          <h1>Safari Tours & Adventures</h1>
          <p>Discover Kenya's most spectacular wildlife experiences</p>
        </div>
      </div>

      <div className="page-container">
        <SearchFilter 
          onSearch={handleSearch} 
          onFilter={handleFilter}
          type="tours"
        />

        <div className="tours-results">
          <div className="results-header">
            <span className="results-count">
              {filteredTours.length} {filteredTours.length === 1 ? 'Tour' : 'Tours'} Found
            </span>
          </div>

          {filteredTours.length === 0 ? (
            <div className="no-results">
              <span className="no-results-icon">🔍</span>
              <h3>No tours found</h3>
              <p>Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="tours-grid">
              {filteredTours.map((tour) => (
                <TourCard key={tour.id} tour={tour} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ToursPage;
