import type { AssetId, MarketDataError } from "../types";

export type ForexInstrumentId = Extract<AssetId, "EUR/USD" | "GBP/USD" | "XAU/USD">;

/**
 * Architecture placeholder for licensed Forex & Precious Metals feeds.
 *
 * Configuration requirement (Server-side only — NEVER expose in NEXT_PUBLIC_*):
 * - Set `FOREX_DATA_PROVIDER` (e.g., "twelvedata" | "oanda" | "polygon")
 * - Set `FOREX_DATA_API_KEY` in server environment variables
 * - Route client requests through a Next.js Route Handler (`/api/market-data/forex`)
 *   so credentials never reach the browser bundle.
 */
export const FOREX_FEED_REQUIREMENTS = {
  instruments: ["EUR/USD", "GBP/USD", "XAU/USD"] as readonly ForexInstrumentId[],
  configured: false,
  requiredEnvVars: ["FOREX_DATA_PROVIDER", "FOREX_DATA_API_KEY"] as const,
} as const;

export function getUnconfiguredForexError(asset: ForexInstrumentId): MarketDataError {
  return {
    code: "UNCONFIGURED",
    message: `${asset} requires a licensed server-side forex/metals API key (FOREX_DATA_API_KEY). Crypto feeds are intentionally not substituted.`,
  };
}
