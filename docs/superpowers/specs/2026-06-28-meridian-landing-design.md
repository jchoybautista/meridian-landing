# Meridian Landing Page — Design Spec

**Date:** 2026-06-28
**Goal:** A premium, interactive, mobile-responsive marketing landing page for the
Meridian crypto & stock tracker. Lives at `C:\Users\jchoy\Work\AI Projects\meridian-landing`
as its own project, separate from the `meridian` app.

## Brand & Design System (inherited from the Meridian app)

Colors (from `meridian/tailwind.config.js`):

| Token | Value | Use |
|-------|-------|-----|
| base | `#0A0E1A` | page background |
| card | `#111827` | cards / panels |
| elevated | `#1F2937` | raised surfaces |
| line | `#1F2937` | borders |
| brand | `#6366F1` (hover `#4F46E5`) | primary indigo |
| logo purple | `#863bff` → glow `#47bfff` | logo / accent glows |
| up | `#22C55E` | gains |
| down | `#EF4444` | losses |
| ink | `#F9FAFB` (muted `#9CA3AF`) | text |

- **Font:** Inter (400–900). Used for both headings and body for brand consistency
  (we intentionally do NOT use the reference prompt's Helvetica Now Display).
- **Logo:** reuse `meridian/public/favicon.svg` (purple geometric mark) + "Meridian" wordmark.
- **Theme:** dark only (matches the real app).

## Stack

New Vite project: React 19 + TypeScript + Tailwind CSS v3 + framer-motion + lucide-react.
Mirrors the Meridian app's stack. No backend, no API keys — all "live" data is simulated
with animated mock generators so the page always runs.

## Decisions (confirmed with user)

1. **Hero coins:** custom, code-built animated crypto coins (glassy badges with real
   BTC/ETH/SOL/ADA/BNB/XRP logos) floating/rolling along a curved track with parallax —
   NOT the reference video (which is un-editable password-manager CGI). Captures the
   reference's spirit while actually showing crypto logos and matching the dark theme.
2. **Theme:** dark, matching the app.
3. **Setup:** new standalone Vite React+TS project.
4. **Feature visuals:** instead of static screenshots, build faux-live DOM recreations of
   Meridian screens with simulated realtime data (ticking prices, flashing green/red,
   animating charts/heatmap). A centerpiece device auto-navigates through screens like a
   hands-free product tour. Real-app screenshots used only as build references for fidelity.

## Page Sections

1. **Hero** — adapts the VaultShield hero structure to Meridian:
   - Navbar: logo + wordmark · center links (Markets, Heatmap, Portfolio, Watchlist, Docs)
     · "Launch App" (brand) + "Sign in" · mobile slide-in sheet (AnimatePresence).
   - Headline (Inter, clamp sizing) with inline lucide icons (TrendingUp / LineChart /
     Activity): "Track every market in real time, all in one place."
   - Subtext: crypto + stocks, realtime via Binance, free & open.
   - CTAs: "Launch Meridian" (rounded-full, purple glow, ArrowRightCircle) + "View live demo".
   - Custom animated crypto-coin scene with mouse/scroll parallax.
   - Staggered fadeUp animations (delay i*0.15, ease [0.22,1,0.36,1]).
   - Background: dark navy with indigo/purple radial glows + faint grid.
2. **Live ticker bar** — auto-scrolling marquee of coin prices, green/red, looks live.
3. **Stats band** — "10k+ assets · Realtime via Binance · $0 forever · WCAG AA".
4. **Feature showcase** — alternating rows, each with its own live mini-mockup:
   Dashboard · Market-cap Heatmap · Realtime candlestick charts · Portfolio sim · Watchlist.
5. **"A live look inside"** — large device frame auto-navigating through screens (centerpiece).
6. **Supported assets** — logo cloud of top coins + stock tickers.
7. **Final CTA band** — "Start tracking in seconds" + Launch App.
8. **Footer** — logo, links, GitHub, built-with.

## Architecture

```
meridian-landing/
  public/favicon.svg            # copied from meridian
  src/
    main.tsx, App.tsx
    index.css                   # Inter import + tokens + base
    data/
      coins.ts                  # coin metadata + inline SVG/logo refs
      mockLive.ts               # animated mock-data generators (prices, candles, heatmap)
    hooks/
      useTickingPrices.ts       # interval-driven simulated price updates
      useAutoTour.ts            # cycles the "live look inside" device through screens
    components/
      Logo.tsx
      landing/
        Navbar.tsx, MobileMenu.tsx
        Hero.tsx, CoinScene.tsx, Coin.tsx
        TickerBar.tsx
        StatsBand.tsx
        FeatureShowcase.tsx, FeatureRow.tsx
        LiveLookInside.tsx
        mockups/                # DOM recreations of Meridian screens
          DashboardMock.tsx, HeatmapMock.tsx, ChartMock.tsx,
          PortfolioMock.tsx, WatchlistMock.tsx
        SupportedAssets.tsx
        CtaBand.tsx
        Footer.tsx
  tailwind.config.js            # Meridian tokens + keyframes
```

Each section is an independent component consuming shared mock-data hooks. Mock generators
are deterministic-ish random walks so numbers move believably without a backend.

## Animation & Interaction

- Framer Motion for entrance (fadeUp), coin float/parallax, mobile sheet, marquee.
- Respect `prefers-reduced-motion` (freeze loops, keep content visible).
- Price cells flash up/down color on change; sparklines/candles redraw on interval.

## Responsive

- Desktop: full nav, multi-column showcase, large coin scene.
- Mobile: hamburger → slide-in sheet; sections stack; coin scene scales down; device
  mockups remain legible (scale, not crop). Verified at 375px and 1440px in browser.

## Accessibility

- Semantic landmarks, keyboard-navigable nav + menu, visible focus rings (brand ring),
  alt/aria labels on logos and decorative coins marked aria-hidden, reduced-motion support.

## Out of Scope (YAGNI)

- Real API/data, auth, routing to a real app, CMS, i18n, analytics, the original CGI video.

## Verification

Build runs (`npm run dev` / `npm run build`), no console errors, visuals match Meridian's
tokens, animations smooth, responsive at mobile + desktop — confirmed via Chrome DevTools.
