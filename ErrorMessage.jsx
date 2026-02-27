import React from 'react';

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-container">
      <p className="error-text">❌ Error: {message}</p>
      <button className="retry-btn" onClick={onRetry}>Retry</button>
    </div>
  );
}
