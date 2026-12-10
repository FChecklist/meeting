// Project: TOWNHALL. Product: meetings gateway. Version 0.1.0. Date 10 Dec 2026. Change CHG-TOWNHALL-20261210-M2.
// Purpose: ONE table of market rules. HOA (USA) and RWA (India) both use this gateway; no per-country copy of the code.
export type MarketCode = "US" | "IN";
export interface MarketRules { code: MarketCode; label: string; currency: "USD" | "INR"; timeZone: string; dateLocale: string }

export const MARKETS: Record<MarketCode, MarketRules> = {
  US: { code: "US", label: "HOA (USA)", currency: "USD", timeZone: "America/New_York", dateLocale: "en-US" },
  IN: { code: "IN", label: "RWA (India)", currency: "INR", timeZone: "Asia/Kolkata", dateLocale: "en-IN" },
};

// Returns the rules for a market code, or null for anything else (no silent default).
export function marketRules(code: unknown): MarketRules | null {
  return typeof code === "string" && Object.prototype.hasOwnProperty.call(MARKETS, code) ? MARKETS[code as MarketCode] : null;
}
