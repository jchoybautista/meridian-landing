import { Github, Twitter } from "lucide-react";
import { Logo } from "../Logo";

const COLUMNS = [
  { title: "Product", links: ["Dashboard", "Heatmap", "Charts", "Portfolio", "Watchlist"] },
  { title: "Markets", links: ["Crypto", "Stocks", "Trending", "Top movers"] },
  { title: "Company", links: ["About", "Docs", "Privacy", "Status"] },
];

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-card/40">
      <div className="mx-auto max-w-content px-5 py-14 sm:px-8">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="col-span-2">
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-ink-muted">
              Track live crypto and stock prices, build a watchlist, and simulate a portfolio.
              Realtime, free, and open.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href="#top"
                aria-label="GitHub"
                className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-ink-muted transition hover:text-ink"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="#top"
                aria-label="Twitter"
                className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-ink-muted transition hover:text-ink"
              >
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <div className="text-sm font-semibold">{col.title}</div>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#top" className="text-sm text-ink-muted transition hover:text-ink">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/8 pt-6 text-xs text-ink-muted sm:flex-row">
          <span>© {new Date().getFullYear()} Meridian. Built as a portfolio project.</span>
          <span>React · TypeScript · Tailwind · Supabase · Binance · CoinGecko</span>
        </div>
      </div>
    </footer>
  );
}
