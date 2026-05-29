import React from 'react';
import './CommoditySelector.css';

const COMMODITIES = [
  { name: 'Gold', icon: '🥇', color: '#FFD700', gradient: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)' },
  { name: 'Copper', icon: '🔶', color: '#B87333', gradient: 'linear-gradient(135deg, #B87333 0%, #8B4513 100%)' },
  { name: 'Silver', icon: '⚪', color: '#C0C0C0', gradient: 'linear-gradient(135deg, #C0C0C0 0%, #A8A8A8 100%)' },
  { name: 'Crude Oil', icon: '🛢️', color: '#1a1a1a', gradient: 'linear-gradient(135deg, #1a1a1a 0%, #000000 100%)' },
  { name: 'Natural Gas', icon: '🔥', color: '#4A90E2', gradient: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)' },
  { name: 'Coffee', icon: '☕', color: '#6F4E37', gradient: 'linear-gradient(135deg, #6F4E37 0%, #4B3621 100%)' },
  { name: 'Sugar', icon: '🍬', color: '#FFB6C1', gradient: 'linear-gradient(135deg, #FFB6C1 0%, #FF69B4 100%)' },
];

function CommoditySelector({ onSelect }) {
  return (
    <div className="commodity-selector">
      <h2 className="selector-title">Select a Commodity to Analyze</h2>
      <p className="selector-subtitle">Get AI-powered market insights, trends, and forecasts</p>

      <div className="commodity-grid">
        {COMMODITIES.map((commodity) => (
          <div
            key={commodity.name}
            className="commodity-card"
            onClick={() => onSelect(commodity)}
            style={{ background: commodity.gradient }}
          >
            <div className="commodity-icon">{commodity.icon}</div>
            <h3 className="commodity-name">{commodity.name}</h3>
            <div className="commodity-hover-text">View Analysis →</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CommoditySelector;
