import React, { useState, useMemo } from 'react';
import { ArrowUpDown, ChevronDown, ChevronUp, Eye, EyeOff, Search, Info } from 'lucide-react';
import type { Holding, SortField, SortDirection } from '../types';
import './HoldingsTable.css';

interface HoldingsTableProps {
  holdings: Holding[];
  selectedCoins: Set<string>;
  onToggleSelect: (coin: string) => void;
  onToggleSelectAll: (checked: boolean) => void;
}

export const HoldingsTable: React.FC<HoldingsTableProps> = ({
  holdings,
  selectedCoins,
  onToggleSelect,
  onToggleSelectAll
}) => {
  // Sort states
  const [sortField, setSortField] = useState<SortField>('coin');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  
  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  
  // Filter state for displaying only "underwater" (loss-making) assets
  const [filterLossOnly, setFilterLossOnly] = useState(false);

  // View All / Collapse states (Show only 6 rows by default, toggle to see all 25 rows)
  const [viewAll, setViewAll] = useState(false);
  const DEFAULT_DISPLAY_COUNT = 6;

  // Currency Formatter
  const formatCurrency = (amount: number, maxDecimals = 2) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: maxDecimals,
      minimumFractionDigits: maxDecimals
    }).format(amount);
  };

  // Safe float formatter
  const formatFloat = (value: number, decimals = 4) => {
    if (value === 0) return '0';
    if (Math.abs(value) < 1e-6) {
      // scientific notation format if extremely small
      return value.toExponential(4);
    }
    return new Intl.NumberFormat('en-US', {
      maximumFractionDigits: decimals
    }).format(value);
  };

  // Handles sorting fields trigger
  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc'); // Default to descending for numbers
    }
  };

  // Renders the sort indicator icon
  const renderSortIndicator = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown size={14} className="sort-icon-inactive" />;
    }
    return sortDirection === 'asc' 
      ? <ChevronUp size={14} className="sort-icon-active" /> 
      : <ChevronDown size={14} className="sort-icon-active" />;
  };

  // Processed table rows (search -> filter -> sort)
  const filteredAndSortedHoldings = useMemo(() => {
    let result = [...holdings];

    // 1. Search Query Filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(h => 
        h.coin.toLowerCase().includes(q) || 
        h.coinName.toLowerCase().includes(q)
      );
    }

    // 2. Loss Making Only Filter (underwater assets)
    if (filterLossOnly) {
      result = result.filter(h => h.stcg.gain < 0 || h.ltcg.gain < 0);
    }

    // 3. Sorting logic
    result.sort((a, b) => {
      let valA: any = a[sortField];
      let valB: any = b[sortField];

      // Handle nested structures or specific fields sorting
      if (sortField === 'stcg') {
        valA = a.stcg.gain;
        valB = b.stcg.gain;
      } else if (sortField === 'ltcg') {
        valA = a.ltcg.gain;
        valB = b.ltcg.gain;
      }

      if (typeof valA === 'string') {
        return sortDirection === 'asc' 
          ? valA.localeCompare(valB) 
          : valB.localeCompare(valA);
      } else {
        return sortDirection === 'asc' 
          ? (valA as number) - (valB as number) 
          : (valB as number) - (valA as number);
      }
    });

    return result;
  }, [holdings, searchQuery, filterLossOnly, sortField, sortDirection]);

  // Determine pagination slice
  const displayedHoldings = useMemo(() => {
    if (viewAll) return filteredAndSortedHoldings;
    return filteredAndSortedHoldings.slice(0, DEFAULT_DISPLAY_COUNT);
  }, [filteredAndSortedHoldings, viewAll]);

  // Bulk checkbox states
  const allDisplayedAreSelected = useMemo(() => {
    if (displayedHoldings.length === 0) return false;
    return displayedHoldings.every(h => selectedCoins.has(h.coin));
  }, [displayedHoldings, selectedCoins]);

  const someDisplayedAreSelected = useMemo(() => {
    if (displayedHoldings.length === 0) return false;
    const count = displayedHoldings.filter(h => selectedCoins.has(h.coin)).length;
    return count > 0 && count < displayedHoldings.length;
  }, [displayedHoldings, selectedCoins]);

  // Helper check for loss-making asset tag
  const isLossMaking = (h: Holding) => {
    return h.stcg.gain < 0 || h.ltcg.gain < 0;
  };

  return (
    <div className="holdings-section glass-panel animate-fade-in">
      {/* ================= TABLE HEADER CONTROLS ================= */}
      <div className="table-controls">
        <div className="controls-left">
          <h2>Holdings & Unrealised Balances</h2>
          <span className="holdings-count">
            Showing {displayedHoldings.length} of {filteredAndSortedHoldings.length} assets
          </span>
        </div>

        <div className="controls-right">
          {/* SEARCH FIELD */}
          <div className="search-box">
            <Search size={16} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search assets (e.g. ETH, MATIC)..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* FILTER LOSS BUTTON */}
          <button 
            className={`btn-filter ${filterLossOnly ? 'active' : ''}`}
            onClick={() => setFilterLossOnly(!filterLossOnly)}
          >
            <span>Loss-making Only</span>
            {filterLossOnly && <span className="filter-badge">On</span>}
          </button>
        </div>
      </div>

      {/* ================= INTERACTIVE TABLE ================= */}
      <div className="table-responsive-container">
        <table className="holdings-table">
          <thead>
            <tr>
              {/* Checkbox selector column */}
              <th className="column-checkbox">
                <label className="custom-checkbox">
                  <input 
                    type="checkbox"
                    checked={allDisplayedAreSelected}
                    ref={el => {
                      if (el) {
                        el.indeterminate = someDisplayedAreSelected;
                      }
                    }}
                    onChange={(e) => onToggleSelectAll(e.target.checked)}
                  />
                  <span className="checkmark"></span>
                </label>
              </th>
              
              {/* Asset Details */}
              <th className="column-asset sortable" onClick={() => handleSort('coin')}>
                <div className="header-cell">
                  <span>Asset</span>
                  {renderSortIndicator('coin')}
                </div>
              </th>

              {/* Total Balance / Average Buy */}
              <th className="column-holdings sortable" onClick={() => handleSort('totalHolding')}>
                <div className="header-cell align-right">
                  <span>Holdings / Avg Buy</span>
                  {renderSortIndicator('totalHolding')}
                </div>
              </th>

              {/* Current Asset Price */}
              <th className="column-price sortable" onClick={() => handleSort('currentPrice')}>
                <div className="header-cell align-right">
                  <span>Current Price</span>
                  {renderSortIndicator('currentPrice')}
                </div>
              </th>

              {/* STCG details */}
              <th className="column-stcg sortable" onClick={() => handleSort('stcg')}>
                <div className="header-cell align-right">
                  <span>Short-Term Gain (STCG)</span>
                  {renderSortIndicator('stcg')}
                </div>
              </th>

              {/* LTCG details */}
              <th className="column-ltcg sortable" onClick={() => handleSort('ltcg')}>
                <div className="header-cell align-right">
                  <span>Long-Term Gain (LTCG)</span>
                  {renderSortIndicator('ltcg')}
                </div>
              </th>

              {/* Harvest amount column */}
              <th className="column-harvest align-right">
                <div className="header-cell align-right">
                  <span>Amount to Sell</span>
                  <div className="tooltip">
                    <Info size={13} className="info-icon" />
                    <span className="tooltip-text">
                      The amount of holdings to sell. Automatically set to total holdings upon selection.
                    </span>
                  </div>
                </div>
              </th>
            </tr>
          </thead>
          
          <tbody>
            {displayedHoldings.length === 0 ? (
              <tr>
                <td colSpan={7} className="empty-table-state">
                  <div className="empty-message">
                    <Search size={32} />
                    <p>No holdings found matching the filter criteria.</p>
                  </div>
                </td>
              </tr>
            ) : (
              displayedHoldings.map((h) => {
                const isSelected = selectedCoins.has(h.coin);
                const isLoss = isLossMaking(h);
                
                return (
                  <tr 
                    key={h.coin} 
                    className={`table-row ${isSelected ? 'row-selected' : ''} ${isLoss ? 'row-loss-making' : ''}`}
                    onClick={() => onToggleSelect(h.coin)}
                  >
                    {/* Checkbox trigger cell */}
                    <td className="column-checkbox" onClick={(e) => e.stopPropagation()}>
                      <label className="custom-checkbox">
                        <input 
                          type="checkbox" 
                          checked={isSelected}
                          onChange={() => onToggleSelect(h.coin)}
                        />
                        <span className="checkmark"></span>
                      </label>
                    </td>

                    {/* Logo & Symbol info */}
                    <td className="column-asset">
                      <div className="asset-details">
                        <img 
                          src={h.logo} 
                          alt={h.coin} 
                          className="asset-logo"
                          onError={(e) => {
                            // Fallback logo in case of broken link
                            (e.target as HTMLImageElement).src = "https://koinx-statics.s3.ap-south-1.amazonaws.com/currencies/DefaultCoin.svg";
                          }}
                        />
                        <div className="asset-meta">
                          <span className="asset-symbol">{h.coin}</span>
                          <span className="asset-name" title={h.coinName}>{h.coinName}</span>
                        </div>
                        {isLoss && (
                          <span className="loss-tag">Loss</span>
                        )}
                      </div>
                    </td>

                    {/* Holdings quantity and cost average */}
                    <td className="column-holdings align-right">
                      <div className="cell-multiline">
                        <span className="value-primary">{formatFloat(h.totalHolding)}</span>
                        <span className="value-secondary">Avg: {formatCurrency(h.averageBuyPrice)}</span>
                      </div>
                    </td>

                    {/* Current token price */}
                    <td className="column-price align-right">
                      <span className="value-primary">{formatCurrency(h.currentPrice)}</span>
                    </td>

                    {/* Short Term gains and quantity */}
                    <td className="column-stcg align-right">
                      <div className="cell-multiline">
                        <span className={`value-primary ${h.stcg.gain > 0 ? 'profit-color' : h.stcg.gain < 0 ? 'loss-color' : ''}`}>
                          {h.stcg.gain > 0 ? '+' : ''}{formatCurrency(h.stcg.gain)}
                        </span>
                        <span className="value-secondary">Bal: {formatFloat(h.stcg.balance)}</span>
                      </div>
                    </td>

                    {/* Long Term gains and quantity */}
                    <td className="column-ltcg align-right">
                      <div className="cell-multiline">
                        <span className={`value-primary ${h.ltcg.gain > 0 ? 'profit-color' : h.ltcg.gain < 0 ? 'loss-color' : ''}`}>
                          {h.ltcg.gain > 0 ? '+' : ''}{formatCurrency(h.ltcg.gain)}
                        </span>
                        <span className="value-secondary">Bal: {formatFloat(h.ltcg.balance)}</span>
                      </div>
                    </td>

                    {/* Dynamic sell amount value */}
                    <td className="column-harvest align-right" onClick={(e) => e.stopPropagation()}>
                      <div className={`sell-amount-container ${isSelected ? 'sell-active' : ''}`}>
                        <span className="sell-amount-val">
                          {isSelected ? formatFloat(h.totalHolding) : '0.00'}
                        </span>
                        {isSelected && <span className="sell-badge">Harvesting</span>}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* ================= VIEW ALL / COLLAPSE TOGGLE (BONUS POINTS) ================= */}
      {filteredAndSortedHoldings.length > DEFAULT_DISPLAY_COUNT && (
        <div className="table-footer">
          <button 
            className="btn-view-all" 
            onClick={() => setViewAll(!viewAll)}
          >
            {viewAll ? (
              <>
                <EyeOff size={16} />
                <span>Show Less Holdings</span>
              </>
            ) : (
              <>
                <Eye size={16} />
                <span>View All Holdings ({filteredAndSortedHoldings.length})</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};
