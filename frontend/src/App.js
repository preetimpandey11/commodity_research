import React, { useState } from 'react';
import axios from 'axios';
import CommoditySelector from './components/CommoditySelector';
import ResearchDashboard from './components/ResearchDashboard';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorDisplay from './components/ErrorDisplay';
import './App.css';

const API_URL = 'http://localhost:8000/api/research';

function App() {
  const [selectedCommodity, setSelectedCommodity] = useState(null);
  const [loading, setLoading] = useState(false);
  const [researchData, setResearchData] = useState(null);
  const [error, setError] = useState(null);

  const handleCommoditySelect = async (commodity) => {
    setSelectedCommodity(commodity);
    setLoading(true);
    setError(null);
    setResearchData(null);

    try {
      const response = await axios.post(API_URL, {
        topic: commodity.name
      });

      if (response.data.status === 'success') {
        const data = response.data.data;

        // Check if response contains an error
        if (data.error) {
          setError(data.error_message || 'Research failed to produce results');
          setResearchData(null);
        } else {
          setResearchData({
            ...data,
            commodity: commodity
          });
        }
      } else {
        setError('Failed to fetch research data');
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to fetch research data');
      console.error('Research error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    setSelectedCommodity(null);
    setResearchData(null);
    setError(null);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🌍 Commodity Research Dashboard</h1>
        <p>AI-Powered Market Analysis & Forecasts</p>
      </header>

      <main className="app-main">
        {!selectedCommodity && !loading && (
          <CommoditySelector onSelect={handleCommoditySelect} />
        )}

        {loading && (
          <LoadingSpinner commodity={selectedCommodity} />
        )}

        {error && (
          <ErrorDisplay error={error} onRetry={handleBack} />
        )}

        {researchData && !loading && (
          <ResearchDashboard data={researchData} onBack={handleBack} />
        )}
      </main>
    </div>
  );
}

export default App;
