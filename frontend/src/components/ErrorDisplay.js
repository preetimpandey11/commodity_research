import React from 'react';
import './ErrorDisplay.css';

function ErrorDisplay({ error, onRetry }) {
  return (
    <div className="error-display">
      <div className="error-icon">⚠️</div>
      <h2 className="error-title">Research Failed</h2>
      <p className="error-message">{error}</p>

      <div className="error-suggestions">
        <h3>Suggestions:</h3>
        <ul>
          <li>Try selecting a different commodity</li>
          <li>Wait a moment and try again</li>
          <li>Check that your internet connection is stable</li>
          <li>Verify API keys are configured correctly</li>
        </ul>
      </div>

      <div className="error-actions">
        <button onClick={onRetry} className="retry-button">
          ← Back to Commodities
        </button>
      </div>

      <div className="error-technical">
        <details>
          <summary>Technical Details</summary>
          <p className="error-technical-info">
            The Deep Agent failed to produce structured output. This could be due to:
          </p>
          <ul>
            <li>API rate limits or quota exceeded</li>
            <li>Invalid or expired API keys</li>
            <li>Network connectivity issues</li>
            <li>Agent output parsing errors</li>
          </ul>
          <p>Check the backend terminal logs for detailed error information.</p>
        </details>
      </div>
    </div>
  );
}

export default ErrorDisplay;
