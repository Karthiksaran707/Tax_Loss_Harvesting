import React from 'react';
import { HelpCircle, Sparkles } from 'lucide-react';
import type { CapitalGains } from '../types';
import './CapitalGainsCard.css';

interface CapitalGainsCardProps {
  preHarvest: CapitalGains;
  postHarvest: CapitalGains;
  selectedCount: number;
}

export const CapitalGainsCard: React.FC<CapitalGainsCardProps> = ({
  preHarvest,
  postHarvest,
  selectedCount
}) => {
  // Format currency in Indian Rupees format (en-IN)
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2,
      minimumFractionDigits: 2
    }).format(amount);
  };

  // Pre-Harvest Calculations
  const preNetStcg = preHarvest.stcg.profits - preHarvest.stcg.losses;
  const preNetLtcg = preHarvest.ltcg.profits - preHarvest.ltcg.losses;
  const preRealisedGains = preNetStcg + preNetLtcg;

  // Post-Harvest Calculations
  const postNetStcg = postHarvest.stcg.profits - postHarvest.stcg.losses;
  const postNetLtcg = postHarvest.ltcg.profits - postHarvest.ltcg.losses;
  const postRealisedGains = postNetStcg + postNetLtcg;

  // Math checking differences
  const stcgProfitDiff = postHarvest.stcg.profits - preHarvest.stcg.profits;
  const stcgLossDiff = postHarvest.stcg.losses - preHarvest.stcg.losses;
  const ltcgProfitDiff = postHarvest.ltcg.profits - preHarvest.ltcg.profits;
  const ltcgLossDiff = postHarvest.ltcg.losses - preHarvest.ltcg.losses;
  
  const realisedGainsDiff = preRealisedGains - postRealisedGains;
  const hasSavings = realisedGainsDiff > 0.01;

  const renderDiffPill = (diff: number, isLoss: boolean) => {
    if (Math.abs(diff) < 0.01) return null;
    const isIncrease = diff > 0;
    const isFavorable = isLoss ? isIncrease : !isIncrease; // loss increase is good (harvesting losses), profit increase is not (for tax offset purposes)
    const sign = isIncrease ? '+' : '';
    
    return (
      <span className={`diff-pill ${isFavorable ? 'favorable' : 'unfavorable'}`}>
        {sign}{formatCurrency(diff)}
      </span>
    );
  };

  return (
    <div className="gains-cards-container">
      {/* ================= PRE-HARVESTING CARD (LEFT - DARK SLATE) ================= */}
      <div className="gains-card pre-harvest animate-fade-in">
        <div className="card-glass-glow"></div>
        <div className="card-header">
          <div className="title-area">
            <span className="card-badge badge-slate">Current State</span>
            <h2>Pre-Harvesting</h2>
          </div>
          <div className="tooltip">
            <HelpCircle size={16} className="tooltip-icon" />
            <span className="tooltip-text">
              Calculated based on currently finalized sales reported via the Capital Gains API.
            </span>
          </div>
        </div>

        <div className="realised-gains-section">
          <span className="section-label">Realised Capital Gains</span>
          <div className="realised-value">{formatCurrency(preRealisedGains)}</div>
          <p className="realised-sub">Sum of Net Short-Term and Net Long-Term gains</p>
        </div>

        <div className="gains-breakdown">
          {/* SHORT TERM BLOCK */}
          <div className="breakdown-block">
            <div className="block-header stcg-theme">
              <h3>Short-Term Capital Gains (STCG)</h3>
            </div>
            <div className="block-row">
              <span className="row-label">Profits</span>
              <span className="row-value profit-color">{formatCurrency(preHarvest.stcg.profits)}</span>
            </div>
            <div className="block-row">
              <span className="row-label">Losses</span>
              <span className="row-value loss-color">{formatCurrency(preHarvest.stcg.losses)}</span>
            </div>
            <div className="block-divider"></div>
            <div className="block-row net-row">
              <span className="row-label">Net STCG</span>
              <span className={`row-value font-bold ${preNetStcg >= 0 ? 'profit-color' : 'loss-color'}`}>
                {formatCurrency(preNetStcg)}
              </span>
            </div>
          </div>

          {/* LONG TERM BLOCK */}
          <div className="breakdown-block">
            <div className="block-header ltcg-theme">
              <h3>Long-Term Capital Gains (LTCG)</h3>
            </div>
            <div className="block-row">
              <span className="row-label">Profits</span>
              <span className="row-value profit-color">{formatCurrency(preHarvest.ltcg.profits)}</span>
            </div>
            <div className="block-row">
              <span className="row-label">Losses</span>
              <span className="row-value loss-color">{formatCurrency(preHarvest.ltcg.losses)}</span>
            </div>
            <div className="block-divider"></div>
            <div className="block-row net-row">
              <span className="row-label">Net LTCG</span>
              <span className={`row-value font-bold ${preNetLtcg >= 0 ? 'profit-color' : 'loss-color'}`}>
                {formatCurrency(preNetLtcg)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ================= POST-HARVESTING CARD (RIGHT - BLUE/INDIGO GRADIENT) ================= */}
      <div className={`gains-card post-harvest ${selectedCount > 0 ? 'active-selection' : ''} animate-fade-in`}>
        <div className="card-glass-glow"></div>
        {selectedCount > 0 && <div className="card-sparkles"><Sparkles size={16} className="sparkle-anim" /></div>}
        
        <div className="card-header">
          <div className="title-area">
            <span className="card-badge badge-blue">Simulation</span>
            <h2>After Harvesting</h2>
          </div>
          <div className="tooltip">
            <HelpCircle size={16} className="tooltip-icon" />
            <span className="tooltip-text">
              Simulates offsets in capital gains dynamically as you sell selected losing holdings.
            </span>
          </div>
        </div>

        <div className="realised-gains-section">
          <div className="realised-label-group">
            <span className="section-label">Realised Capital Gains</span>
            {selectedCount > 0 && (
              <span className={`indicator-pill ${hasSavings ? 'save-pill' : 'mirror-pill'}`}>
                {hasSavings ? 'Tax Savings Unlocked' : 'Select underwater assets'}
              </span>
            )}
          </div>
          <div className="realised-value text-gradient-glow">
            {formatCurrency(postRealisedGains)}
          </div>
          <p className="realised-sub text-white-50">
            {selectedCount > 0 
              ? `${selectedCount} holding${selectedCount > 1 ? 's' : ''} selected in simulation` 
              : 'Matches current state until holdings are selected below'}
          </p>
        </div>

        <div className="gains-breakdown">
          {/* SHORT TERM BLOCK */}
          <div className="breakdown-block glass-block">
            <div className="block-header stcg-theme">
              <h3>Short-Term Capital Gains (STCG)</h3>
            </div>
            <div className="block-row">
              <span className="row-label">Profits</span>
              <div className="row-val-group">
                {renderDiffPill(stcgProfitDiff, false)}
                <span className="row-value">{formatCurrency(postHarvest.stcg.profits)}</span>
              </div>
            </div>
            <div className="block-row">
              <span className="row-label">Losses</span>
              <div className="row-val-group">
                {renderDiffPill(stcgLossDiff, true)}
                <span className="row-value">{formatCurrency(postHarvest.stcg.losses)}</span>
              </div>
            </div>
            <div className="block-divider glass-divider"></div>
            <div className="block-row net-row">
              <span className="row-label">Net STCG</span>
              <span className={`row-value font-bold ${postNetStcg >= 0 ? 'profit-color-bright' : 'loss-color-bright'}`}>
                {formatCurrency(postNetStcg)}
              </span>
            </div>
          </div>

          {/* LONG TERM BLOCK */}
          <div className="breakdown-block glass-block">
            <div className="block-header ltcg-theme">
              <h3>Long-Term Capital Gains (LTCG)</h3>
            </div>
            <div className="block-row">
              <span className="row-label">Profits</span>
              <div className="row-val-group">
                {renderDiffPill(ltcgProfitDiff, false)}
                <span className="row-value">{formatCurrency(postHarvest.ltcg.profits)}</span>
              </div>
            </div>
            <div className="block-row">
              <span className="row-label">Losses</span>
              <div className="row-val-group">
                {renderDiffPill(ltcgLossDiff, true)}
                <span className="row-value">{formatCurrency(postHarvest.ltcg.losses)}</span>
              </div>
            </div>
            <div className="block-divider glass-divider"></div>
            <div className="block-row net-row">
              <span className="row-label">Net LTCG</span>
              <span className={`row-value font-bold ${postNetLtcg >= 0 ? 'profit-color-bright' : 'loss-color-bright'}`}>
                {formatCurrency(postNetLtcg)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
