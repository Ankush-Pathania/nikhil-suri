export type AssetId =
  | "BTC/USDT"
  | "ETH/USDT"
  | "SOL/USDT"
  | "EUR/USD"
  | "GBP/USD"
  | "XAU/USD";

export type AssetCategory = "crypto" | "forex";

export type Timeframe = "1m" | "5m" | "15m" | "1h" | "4h" | "1d";

export type ConnectionStatus =
  | "LIVE"
  | "CONNECTING"
  | "RECONNECTING"
  | "DELAYED"
  | "OFFLINE";

export type DataFreshness =
  | "realtime"
  | "delayed"
  | "historical"
  | "unconfigured";

export interface InstrumentConfig {
  id: AssetId;
  label: string;
  base: string;
  quote: string;
  category: AssetCategory;
  providerSymbol: string;
  providerName: string;
  enabled: boolean;
  pricePrecision: number;
  volumeLabel: string;
  disabledReason?: string;
}

export interface MarketCandle {
  /** UNIX timestamp in seconds (Lightweight Charts UTCTimestamp compatible). */
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface MarketTickerSnapshot {
  asset: AssetId;
  symbol: string;
  price: number;
  changePercent24h: number;
  high24h: number;
  low24h: number;
  volume24h: number;
  quoteVolume24h: number;
  updatedAt: number;
  provider: string;
  freshness: DataFreshness;
}

export interface MarketDataError {
  code: "NETWORK" | "RATE_LIMIT" | "TIMEOUT" | "UNAVAILABLE" | "UNCONFIGURED";
  message: string;
  retryAfterMs?: number;
}

export interface MarketDataProvider {
  readonly name: string;
  fetchHistoricalCandles(
    symbol: string,
    timeframe: Timeframe,
    limit: number,
    signal?: AbortSignal
  ): Promise<MarketCandle[]>;
  fetchTicker24h(
    asset: AssetId,
    symbol: string,
    signal?: AbortSignal
  ): Promise<MarketTickerSnapshot>;
  createStreamUrl(symbol: string, timeframe: Timeframe): string;
}
