/**
 * Self-contained inline crypto logos for the top coins.
 * Each renders a brand-colored disc with the coin's iconic mark, so the
 * floating "coins" in the hero genuinely read as Bitcoin, Ethereum, etc.
 * with zero network dependency.
 */

export type CoinSymbol =
  | "BTC"
  | "ETH"
  | "SOL"
  | "BNB"
  | "XRP"
  | "ADA"
  | "DOGE"
  | "AVAX"
  | "DOT"
  | "LINK"
  | "MATIC"
  | "USDC";

export const COIN_BRAND: Record<CoinSymbol, string> = {
  BTC: "#F7931A",
  ETH: "#627EEA",
  SOL: "#000000",
  BNB: "#F3BA2F",
  XRP: "#23292F",
  ADA: "#0033AD",
  DOGE: "#C2A633",
  AVAX: "#E84142",
  DOT: "#E6007A",
  LINK: "#2A5ADA",
  MATIC: "#8247E5",
  USDC: "#2775CA",
};

/** Inner mark, drawn on a transparent background (parent supplies the disc). */
function Mark({ symbol }: { symbol: CoinSymbol }) {
  switch (symbol) {
    case "BTC":
      return (
        <text
          x="50%"
          y="53%"
          dominantBaseline="central"
          textAnchor="middle"
          fontSize="60"
          fontWeight="700"
          fill="#fff"
          fontFamily="Inter, sans-serif"
        >
          ₿
        </text>
      );
    case "ETH":
      return (
        <g transform="translate(31 16) scale(0.265)">
          <path fill="#fff" fillOpacity=".6" d="M127.9 0 125.2 9.5v275.7l2.7 2.7 127.9-75.6z" />
          <path fill="#fff" d="M127.9 0 0 212.3l127.9 75.6V154.2z" />
          <path fill="#fff" fillOpacity=".6" d="m127.9 312.2-1.5 1.9v98.2l1.5 4.5L256 236.6z" />
          <path fill="#fff" d="M127.9 416.9v-104.7L0 236.6z" />
          <path fill="#fff" fillOpacity=".2" d="m127.9 287.9 127.9-75.6-127.9-58.1z" />
          <path fill="#fff" fillOpacity=".6" d="M0 212.3l127.9 75.6V154.2z" />
        </g>
      );
    case "SOL":
      return (
        <g transform="translate(22 26)">
          <defs>
            <linearGradient id="sol-grad" x1="0" y1="0" x2="56" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#9945FF" />
              <stop offset="1" stopColor="#14F195" />
            </linearGradient>
          </defs>
          <g fill="url(#sol-grad)">
            <path d="M9 3h47a3 3 0 0 1 2.1 5.1l-7 7A3 3 0 0 1 51 16H4a3 3 0 0 1-2.1-5.1l7-7A3 3 0 0 1 9 3Z" />
            <path d="M9 19h47a3 3 0 0 1 2.1 5.1l-7 7A3 3 0 0 1 51 32H4a3 3 0 0 1-2.1-5.1l7-7A3 3 0 0 1 9 19Z" transform="translate(0 0)" />
            <path d="M9 35h47a3 3 0 0 1 2.1 5.1l-7 7A3 3 0 0 1 51 48H4a3 3 0 0 1-2.1-5.1l7-7A3 3 0 0 1 9 35Z" />
          </g>
        </g>
      );
    case "BNB":
      return (
        <g transform="translate(20 20)" fill="#fff">
          <path d="M30 0 39 9 18 30 9 21z" transform="translate(-3 0)" />
          <rect x="3" y="22" width="11" height="11" transform="rotate(45 8.5 27.5)" />
          <rect x="46" y="22" width="11" height="11" transform="rotate(45 51.5 27.5)" />
          <rect x="24.5" y="0" width="11" height="11" transform="rotate(45 30 5.5)" />
          <rect x="24.5" y="44" width="11" height="11" transform="rotate(45 30 49.5)" />
          <rect x="22" y="21.5" width="16" height="16" transform="rotate(45 30 29.5)" />
        </g>
      );
    case "XRP":
      return (
        <g transform="translate(20 24)" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round">
          <path d="M2 2c8 12 18 12 28 0" />
          <path d="M58 2c-8 12-18 12-28 0" transform="translate(0 0)" />
          <path d="M2 36c8-12 18-12 28 0" />
          <path d="M58 36c-8-12-18-12-28 0" />
        </g>
      );
    case "ADA":
      return (
        <g transform="translate(14 14)" fill="#fff">
          <circle cx="36" cy="11" r="4" />
          <circle cx="36" cy="61" r="4" />
          <circle cx="11" cy="25" r="4" />
          <circle cx="61" cy="25" r="4" />
          <circle cx="11" cy="47" r="4" />
          <circle cx="61" cy="47" r="4" />
          <circle cx="36" cy="36" r="6.5" />
          <circle cx="22" cy="18" r="3" />
          <circle cx="50" cy="18" r="3" />
          <circle cx="22" cy="54" r="3" />
          <circle cx="50" cy="54" r="3" />
        </g>
      );
    default:
      // Brand-colored disc + bold ticker for the secondary coins.
      return (
        <text
          x="50%"
          y="54%"
          dominantBaseline="central"
          textAnchor="middle"
          fontSize={symbol.length > 3 ? "26" : "34"}
          fontWeight="800"
          fill="#fff"
          fontFamily="Inter, sans-serif"
        >
          {symbol === "MATIC" ? "P" : symbol === "USDC" ? "$" : symbol[0]}
        </text>
      );
  }
}

export function CoinLogo({
  symbol,
  size = 88,
  className,
}: {
  symbol: CoinSymbol;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label={`${symbol} logo`}
    >
      <circle cx="50" cy="50" r="50" fill={COIN_BRAND[symbol]} />
      <Mark symbol={symbol} />
    </svg>
  );
}
