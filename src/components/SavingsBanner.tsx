import React from 'react';
import { Sparkles, ArrowRight, Lightbulb } from 'lucide-react';
import './SavingsBanner.css';

interface SavingsBannerProps {
  preRealisedGains: number;
  postRealisedGains: number;
}

export const SavingsBanner: React.FC<SavingsBannerProps> = ({
  preRealisedGains,
  postRealisedGains
}) => {
  const gainsReduction = preRealisedGains - postRealisedGains;
  const isVisible = gainsReduction > 0.01;

  if (!isVisible) return null;

  // Let's assume a tax rate of 30% for estimated VDA/Crypto tax saved in India, or similar flat rate.
  const TAX_RATE = 0.30; 
  const estimatedTaxSaved = gainsReduction * TAX_RATE;

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0 // Keep it neat for the banner
    }).format(amount);
  };

  return (
    <div className="savings-banner-container animate-fade-in">
      <div className="savings-card-glow"></div>
      
      <div className="banner-content">
        <div className="banner-icon-area">
          <Sparkles className="sparkle-gold icon-pulse" size={28} />
        </div>
        
        <div className="banner-text-area">
          <h3>
            You're going to save <span className="savings-highlight">{formatCurrency(estimatedTaxSaved)}</span> in estimated taxes!
          </h3>
          <p>
            By harvesting these selected assets at a loss, you reduce your taxable capital gains from{' '}
            <span className="strike-text">{formatCurrency(preRealisedGains)}</span> to{' '}
            <span className="glow-text">{formatCurrency(postRealisedGains)}</span> (a{' '}
            <strong>{formatCurrency(gainsReduction)}</strong> offset in gains).
          </p>
        </div>
      </div>

      <div className="banner-action-area">
        <div className="tax-badge">
          <Lightbulb size={12} />
          <span>Calculated at standard 30% crypto tax rate</span>
        </div>
        <button className="btn-action" onClick={() => alert('Harvesting simulated! In a live environment, this would initiate a transaction builder to sell these assets on your connected exchanges.')}>
          <span>Execute Harvest</span>
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
};
