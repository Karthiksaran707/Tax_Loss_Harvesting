import React from 'react';
import { TrendingUp, Shield, BarChart2, RefreshCw } from 'lucide-react';
import './Header.css';

interface HeaderProps {
  onReset: () => void;
  isResetDisabled: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onReset, isResetDisabled }) => {
  return (
    <header className="dashboard-header glass-panel">
      <div className="header-left">
        <div className="logo-container">
          <span className="logo-icon">
            <TrendingUp size={24} className="accent-icon" />
          </span>
          <div className="logo-text">
            <span className="brand-name">Koin<span className="brand-x">X</span></span>
            <span className="brand-sub">Tax Optimizer</span>
          </div>
        </div>

        <nav className="header-nav">
          <a href="#dashboard" className="nav-item active">
            <BarChart2 size={16} />
            <span>Loss Harvesting</span>
          </a>
          <a href="#tax-reports" className="nav-item">
            <Shield size={16} />
            <span>Tax Reports</span>
          </a>
        </nav>
      </div>

      <div className="header-right">
        <div className="status-indicator">
          <span className="status-dot online"></span>
          <span className="status-label">Sandbox Environment</span>
        </div>
        
        <button 
          className="btn-reset" 
          onClick={onReset} 
          disabled={isResetDisabled}
          title="Reset selections to initial state"
        >
          <RefreshCw size={14} className={!isResetDisabled ? 'spin-hover' : ''} />
          <span>Reset Selections</span>
        </button>
      </div>
    </header>
  );
};
