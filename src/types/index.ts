export interface StcgLtcg {
  balance: number;
  gain: number;
}

export interface Holding {
  coin: string;
  coinName: string;
  logo: string;
  currentPrice: number;
  totalHolding: number;
  averageBuyPrice: number;
  stcg: StcgLtcg;
  ltcg: StcgLtcg;
}

export interface GainCategory {
  profits: number;
  losses: number;
}

export interface CapitalGains {
  stcg: GainCategory;
  ltcg: GainCategory;
}

export interface CapitalGainsResponse {
  capitalGains: CapitalGains;
}

export type SortField = 'coin' | 'stcg' | 'ltcg' | 'currentPrice' | 'totalHolding';
export type SortDirection = 'asc' | 'desc';
