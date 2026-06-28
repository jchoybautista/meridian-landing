import { motion } from "framer-motion";
import { LayoutDashboard, Grid3x3, CandlestickChart, Wallet, Star, Check } from "lucide-react";
import type { LiveCoin } from "../../data/mockLive";
import { AppFrame } from "./AppFrame";
import { DashboardMock } from "./mockups/DashboardMock";
import { HeatmapMock } from "./mockups/HeatmapMock";
import { ChartMock } from "./mockups/ChartMock";
import { PortfolioMock } from "./mockups/PortfolioMock";
import { WatchlistMock } from "./mockups/WatchlistMock";

interface Feature {
  id: string;
  icon: typeof LayoutDashboard;
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
  render: (coins: LiveCoin[]) => React.ReactNode;
  url: string;
}

const FEATURES: Feature[] = [
  {
    id: "markets",
    icon: LayoutDashboard,
    eyebrow: "Dashboard",
    title: "Your whole market, one glance",
    body: "A live bento dashboard pulls global stats, top movers, sentiment and prices into a single fast view — updating in real time.",
    points: ["Global market cap & volume", "Fear & Greed index", "Trending coins & top movers"],
    render: (c) => <DashboardMock coins={c} />,
    url: "app.meridian.io/dashboard",
  },
  {
    id: "heatmap",
    icon: Grid3x3,
    eyebrow: "Heatmap",
    title: "See where the money moves",
    body: "A market-cap-weighted heatmap colors every asset by 24h performance, so momentum and rotation jump out instantly.",
    points: ["Sized by market cap", "Live color by 24h change", "Crypto and stock sectors"],
    render: () => <HeatmapMock />,
    url: "app.meridian.io/heatmap",
  },
  {
    id: "charts",
    icon: CandlestickChart,
    eyebrow: "Realtime charts",
    title: "Candles that tick tick-by-tick",
    body: "Stream Binance candlesticks with a precise OHLC hover tooltip and multiple intervals — no refresh, ever.",
    points: ["Live Binance WebSocket feed", "Binance-style OHLC tooltip", "15m · 1H · 4H · 1D intervals"],
    render: () => <ChartMock />,
    url: "app.meridian.io/asset/btc",
  },
  {
    id: "portfolio",
    icon: Wallet,
    eyebrow: "Portfolio",
    title: "Simulate before you commit",
    body: "Enter holdings and watch total value, allocation and daily P/L recompute live against streaming prices.",
    points: ["Live total value & P/L", "Allocation donut", "Per-holding breakdown"],
    render: (c) => <PortfolioMock coins={c} />,
    url: "app.meridian.io/portfolio",
  },
  {
    id: "watchlist",
    icon: Star,
    eyebrow: "Watchlist",
    title: "Track what matters to you",
    body: "Star any asset and it syncs to your account with live prices and sparklines, on every device.",
    points: ["One-tap star to save", "Synced across devices", "Sparklines & live quotes"],
    render: (c) => <WatchlistMock coins={c} />,
    url: "app.meridian.io/watchlist",
  },
];

function Row({ f, index, coins }: { f: Feature; index: number; coins: LiveCoin[] }) {
  const reversed = index % 2 === 1;
  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14">
      {/* copy */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className={reversed ? "lg:order-2" : ""}
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-brand">
          <f.icon className="h-3.5 w-3.5" />
          {f.eyebrow}
        </div>
        <h3 className="mt-4 text-[clamp(1.5rem,3vw,2.1rem)] font-extrabold leading-tight tracking-tight">
          {f.title}
        </h3>
        <p className="mt-3 max-w-md text-ink-muted">{f.body}</p>
        <ul className="mt-5 flex flex-col gap-2.5">
          {f.points.map((p) => (
            <li key={p} className="flex items-center gap-2.5 text-sm">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-up/15 text-up">
                <Check className="h-3 w-3" />
              </span>
              {p}
            </li>
          ))}
        </ul>
      </motion.div>

      {/* live mockup */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`relative ${reversed ? "lg:order-1" : ""}`}
      >
        <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-brand/10 blur-3xl" />
        <AppFrame url={f.url}>
          <div className="h-[280px] sm:h-[320px]">{f.render(coins)}</div>
        </AppFrame>
      </motion.div>
    </div>
  );
}

export function FeatureShowcase({ coins }: { coins: LiveCoin[] }) {
  return (
    <section id="features" className="mx-auto max-w-content px-5 py-12 sm:px-8">
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <h2 className="text-[clamp(1.8rem,4vw,2.8rem)] font-extrabold tracking-tight">
          Everything you need to read the market
        </h2>
        <p className="mt-4 text-ink-muted">
          Built for speed and clarity — every panel is live, accessible, and works the moment you open it.
        </p>
      </div>
      <div className="flex flex-col gap-24">
        {FEATURES.map((f, i) => (
          <div key={f.id} id={f.id}>
            <Row f={f} index={i} coins={coins} />
          </div>
        ))}
      </div>
    </section>
  );
}
