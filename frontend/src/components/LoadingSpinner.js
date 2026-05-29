import React from 'react';
import './LoadingSpinner.css';

function LoadingSpinner({ commodity }) {
  return (
    <div className="loading-container">
      <div className="loading-card">
        <div className="loading-icon">{commodity?.icon}</div>
        <h2 className="loading-title">Researching {commodity?.name}...</h2>
        <div className="spinner"></div>
        <div className="loading-steps">
          <div className="step">🔍 Searching multiple sources</div>
          <div className="step">📊 Analyzing market data</div>
          <div className="step">📈 Generating forecasts</div>
          <div className="step">🎯 Identifying trends</div>
        </div>
        <p className="loading-note">This may take 30-60 seconds...</p>
      </div>
    </div>
  );
}

export default LoadingSpinner;
