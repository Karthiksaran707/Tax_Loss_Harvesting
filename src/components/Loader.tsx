import React from 'react';
import './Loader.css';

export const Loader: React.FC = () => {
  return (
    <div className="loader-overlay animate-fade-in">
      <div className="loader-card glass-panel">
        <div className="spinner-glow"></div>
        <div className="spinner"></div>
        <h3>Loading Financial Data...</h3>
        <p>Fetching current holding prices and capital gains balances from sandbox servers.</p>
        
        {/* Skeleton items block inside loader for nice visual transition */}
        <div className="skeleton-grid">
          <div className="skeleton-item h-12"></div>
          <div className="skeleton-item h-6 w-3/4"></div>
          <div className="skeleton-item h-6"></div>
          <div className="skeleton-item h-6 w-1/2"></div>
        </div>
      </div>
    </div>
  );
};
