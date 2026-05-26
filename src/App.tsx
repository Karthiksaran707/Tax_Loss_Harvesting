import { useState, useEffect, useMemo } from 'react';
import { fetchHoldings, fetchCapitalGains } from './services/mockApi';
import type { Holding, CapitalGains } from './types';
import { Header } from './components/Header';
import { CapitalGainsCard } from './components/CapitalGainsCard';
import { SavingsBanner } from './components/SavingsBanner';
import { HoldingsTable } from './components/HoldingsTable';
import { Loader } from './components/Loader';
import { ErrorState } from './components/ErrorState';
import { Info } from 'lucide-react';
import './App.css';

function App() {
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [initialGains, setInitialGains] = useState<CapitalGains | null>(null);
  
  const [selectedCoins, setSelectedCoins] = useState<Set<string>>(new Set());
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initialize data on load
  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [holdingsRes, gainsRes] = await Promise.all([
        fetchHoldings(),
        fetchCapitalGains()
      ]);
      setHoldings(holdingsRes);
      setInitialGains(gainsRes.capitalGains);
    } catch (err: any) {
      setError(err?.message || 'Failed to fetch financial dashboard data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Selection handlers
  const handleToggleSelect = (coin: string) => {
    setSelectedCoins(prev => {
      const next = new Set(prev);
      if (next.has(coin)) {
        next.delete(coin);
      } else {
        next.add(coin);
      }
      return next;
    });
  };

  // Bulk toggle select all displaying assets
  const handleToggleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedCoins(new Set(holdings.map(h => h.coin)));
    } else {
      setSelectedCoins(new Set());
    }
  };

  // Reset all selections
  const handleResetSelections = () => {
    setSelectedCoins(new Set());
  };

  // Real-time Post-Harvesting Gains calculator
  const postHarvestGains = useMemo<CapitalGains>(() => {
    if (!initialGains) {
      return {
        stcg: { profits: 0, losses: 0 },
        ltcg: { profits: 0, losses: 0 }
      };
    }

    // Initialize with copy of initial gains
    const post: CapitalGains = {
      stcg: { ...initialGains.stcg },
      ltcg: { ...initialGains.ltcg }
    };

    // Apply gains/losses for each selected coin holding
    selectedCoins.forEach(coinSymbol => {
      const holdingObj = holdings.find(h => h.coin === coinSymbol);
      if (!holdingObj) return;

      // Short term adjustment
      const stcgGain = holdingObj.stcg.gain;
      if (stcgGain > 0) {
        post.stcg.profits += stcgGain;
      } else if (stcgGain < 0) {
        post.stcg.losses += Math.abs(stcgGain);
      }

      // Long term adjustment
      const ltcgGain = holdingObj.ltcg.gain;
      if (ltcgGain > 0) {
        post.ltcg.profits += ltcgGain;
      } else if (ltcgGain < 0) {
        post.ltcg.losses += Math.abs(ltcgGain);
      }
    });

    return post;
  }, [initialGains, holdings, selectedCoins]);

  // Formatted realised gains values for banner check
  const preRealisedGainsValue = useMemo(() => {
    if (!initialGains) return 0;
    const netStcg = initialGains.stcg.profits - initialGains.stcg.losses;
    const netLtcg = initialGains.ltcg.profits - initialGains.ltcg.losses;
    return netStcg + netLtcg;
  }, [initialGains]);

  const postRealisedGainsValue = useMemo(() => {
    const netStcg = postHarvestGains.stcg.profits - postHarvestGains.stcg.losses;
    const netLtcg = postHarvestGains.ltcg.profits - postHarvestGains.ltcg.losses;
    return netStcg + netLtcg;
  }, [postHarvestGains]);

  return (
    <div className="app-layout">
      {/* BACKGROUND DECORATIVE GLOW SPHERES */}
      <div className="bg-sphere sphere-blue"></div>
      <div className="bg-sphere sphere-violet"></div>

      <div className="app-container">
        {/* HEADER BRANDING */}
        <Header 
          onReset={handleResetSelections} 
          isResetDisabled={selectedCoins.size === 0} 
        />

        {loading ? (
          <Loader />
        ) : error ? (
          <ErrorState message={error} onRetry={loadData} />
        ) : (
          <main className="dashboard-content">
            {/* WELCOME / SUMMARY INFO AREA */}
            <div className="dashboard-intro animate-fade-in">
              <div className="intro-left">
                <h1>Tax Loss Harvesting Tool</h1>
                <p>
                  Harvest your crypto losses to offset capital gains and slash your tax liabilities in real time.
                  Select underwater holdings below to simulate optimized net taxes.
                </p>
              </div>
              <div className="intro-right glass-panel">
                <div className="info-badge">
                  <Info size={14} className="info-icon" />
                  <span>How it works: Selling loss-making assets locks in realized losses that subtract from total profits.</span>
                </div>
              </div>
            </div>

            {/* DUAL COMPARISON CARDS */}
            {initialGains && (
              <CapitalGainsCard 
                preHarvest={initialGains} 
                postHarvest={postHarvestGains} 
                selectedCount={selectedCoins.size}
              />
            )}

            {/* SAVINGS BANNER (AUTO-SHOWN ON OFFSETS) */}
            <SavingsBanner 
              preRealisedGains={preRealisedGainsValue}
              postRealisedGains={postRealisedGainsValue}
            />

            {/* HOLDINGS INTERACTIVE TABLE */}
            <HoldingsTable 
              holdings={holdings}
              selectedCoins={selectedCoins}
              onToggleSelect={handleToggleSelect}
              onToggleSelectAll={handleToggleSelectAll}
            />
          </main>
        )}

        {/* FOOTER METRICS */}
        <footer className="dashboard-footer-info">
          <p>© {new Date().getFullYear()} KoinX Technologies. Sandbox simulations use mock VDA tax indices for educational calculations.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
