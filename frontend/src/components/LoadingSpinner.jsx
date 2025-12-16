import React from 'react';
import '../styles/LoadingSpinner.css';

function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div className="loading-container">
      <div className="loading-spinner">
        <div className="spinner"></div>
      </div>
      <p className="loading-message">{message}</p>
      <p className="loading-swahili">Please wait...</p>
    </div>
  );
}

export default LoadingSpinner;
