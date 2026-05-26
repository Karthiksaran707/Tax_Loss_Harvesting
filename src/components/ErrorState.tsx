import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import './ErrorState.css';

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ message, onRetry }) => {
  return (
    <div className="error-container animate-fade-in">
      <div className="error-card glass-panel">
        <div className="error-glow"></div>
        <AlertCircle size={48} className="error-icon" />
        <h3>Data Fetching Failed</h3>
        <p className="error-message">{message}</p>
        <p className="error-hint">This sandbox simulator mimics actual API latency. Occasionally, network handshakes fail. Please retry to load holdings.</p>
        <button className="btn-retry" onClick={onRetry}>
          <RefreshCw size={14} />
          <span>Retry Connection</span>
        </button>
      </div>
    </div>
  );
};
