import type { CoinSymbol } from "../components/CoinLogo";

export interface CoinSeed {
  symbol: CoinSymbol;
  name: string;
  price: number;
  change24h: number; // percent
  marketCap: number; // in billions, for heatmap weighting
}

/** Plausible mid-2026 seed values; everything animates off these. */
export const COINS: CoinSeed[] = [
  { symbol: "BTC", name: "Bitcoin", price: 71450.32, change24h: 2.41, marketCap: 1410 },
  { symbol: "ETH", name: "Ethereum", price: 3890.18, change24h: 1.84, marketCap: 468 },
  { symbol: "SOL", name: "Solana", price: 198.74, change24h: 4.92, marketCap: 92 },
  { symbol: "BNB", name: "BNB", price: 612.5, change24h: -0.73, marketCap: 89 },
  { symbol: "XRP", name: "XRP", price: 0.6234, change24h: 3.17, marketCap: 35 },
  { symbol: "ADA", name: "Cardano", price: 0.4521, change24h: -1.26, marketCap: 16 },
  { symbol: "DOGE", name: "Dogecoin", price: 0.1583, change24h: 5.64, marketCap: 23 },
  { symbol: "AVAX", name: "Avalanche", price: 38.92, change24h: -2.08, marketCap: 15 },
  { symbol: "DOT", name: "Polkadot", price: 7.31, change24h: 0.94, marketCap: 10 },
  { symbol: "LINK", name: "Chainlink", price: 18.27, change24h: 2.73, marketCap: 11 },
  { symbol: "MATIC", name: "Polygon", price: 0.7845, change24h: -0.51, marketCap: 8 },
  { symbol: "USDC", name: "USD Coin", price: 1.0, change24h: 0.01, marketCap: 34 },
];

/** Popular stock tickers shown in the "supported assets" cloud. */
export const STOCKS = [
  "AAPL",
  "MSFT",
  "NVDA",
  "TSLA",
  "AMZN",
  "GOOGL",
  "META",
  "AMD",
];

/** Coins that physically float in the hero scene (the most iconic ones). */
export const HERO_COINS: CoinSymbol[] = ["BTC", "ETH", "SOL", "BNB", "XRP", "ADA"];
