import { useEffect, useState } from "react";
import { makeCandles, nextCandle, type Candle } from "../../../data/mockLive";
import { CoinLogo } from "../../CoinLogo";

const COUNT = 34;

export function ChartMock() {
  const [candles, setCandles] = useState<Candle[]>(() => makeCandles(COUNT, 71200, 320));

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setCandles((prev) => [...prev.slice(1), nextCandle(prev[prev.length - 1], 320)]);
    }, 1500);
    return () => clearInterval(id);
  }, []);

  const highs = candles.map((c) => c.h);
  const lows = candles.map((c) => c.l);
  const max = Math.max(...highs);
  const min = Math.min(...lows);
  const range = max - min || 1;
  const W = 520;
  const H = 240;
  const pad = 8;
  const cw = (W - pad * 2) / COUNT;
  const y = (v: number) => pad + ((max - v) / range) * (H - pad * 2);

  const last = candles[candles.length - 1];
  const lastUp = last.c >= last.o;

  return (
    <div className="flex h-full flex-col">
      {/* header */}
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div className="flex items-center gap-2.5">
          <CoinLogo symbol="BTC" size={26} />
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold">
              BTC<span className="text-ink-muted">/USDT</span>
            </div>
            <div className="text-[10px] text-ink-muted">Binance · Live</div>
          </div>
        </div>
        <div className="text-right">
          <div className={`text-sm font-bold tabular-nums ${lastUp ? "text-up" : "text-down"}`}>
            ${last.c.toLocaleString("en-US", { maximumFractionDigits: 0 })}
          </div>
          <div className="flex items-center justify-end gap-1 text-[10px]">
            {["15m", "1H", "4H", "1D"].map((t, i) => (
              <span
                key={t}
                className={`rounded px-1.5 py-0.5 ${i === 1 ? "bg-brand/20 text-brand" : "text-ink-muted"}`}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* chart */}
      <div className="relative flex-1">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" preserveAspectRatio="none">
          {[0.25, 0.5, 0.75].map((g) => (
            <line
              key={g}
              x1="0"
              x2={W}
              y1={pad + g * (H - pad * 2)}
              y2={pad + g * (H - pad * 2)}
              stroke="#1F2937"
              strokeWidth="1"
            />
          ))}
          {candles.map((c, i) => {
            const up = c.c >= c.o;
            const color = up ? "#22C55E" : "#EF4444";
            const cx = pad + i * cw + cw / 2;
            const bodyTop = y(Math.max(c.o, c.c));
            const bodyBot = y(Math.min(c.o, c.c));
            return (
              <g key={i}>
                <line x1={cx} x2={cx} y1={y(c.h)} y2={y(c.l)} stroke={color} strokeWidth="1" />
                <rect
                  x={cx - cw * 0.3}
                  y={bodyTop}
                  width={cw * 0.6}
                  height={Math.max(bodyBot - bodyTop, 1)}
                  fill={color}
                />
              </g>
            );
          })}
        </svg>

        {/* Binance-style OHLC tooltip */}
        <div className="absolute left-3 top-3 rounded-md border border-line bg-base/85 px-2.5 py-1.5 text-[10px] backdrop-blur">
          <div className="flex gap-2 tabular-nums">
            <span className="text-ink-muted">O</span>
            <span>{last.o.toFixed(0)}</span>
            <span className="text-ink-muted">H</span>
            <span className="text-up">{last.h.toFixed(0)}</span>
          </div>
          <div className="flex gap-2 tabular-nums">
            <span className="text-ink-muted">L</span>
            <span className="text-down">{last.l.toFixed(0)}</span>
            <span className="text-ink-muted">C</span>
            <span>{last.c.toFixed(0)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
