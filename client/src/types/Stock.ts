export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap: number;
  pe: number;
  sector: string;
  recommendation: 'BUY' | 'HOLD' | 'SELL';
  confidence: number;
}

export interface StockFilters {
  sector?: string;
  recommendation?: string;
  limit?: number;
}