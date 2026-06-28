import { motion, type MotionValue, useTransform } from "framer-motion";
import { CoinLogo, COIN_BRAND, type CoinSymbol } from "../CoinLogo";

export interface CoinSpec {
  symbol: CoinSymbol;
  /** % position within the scene */
  x: number;
  y: number;
  size: number;
  /** depth 0..1 — affects parallax strength and blur */
  depth: number;
  delay: number;
  floatRange: number;
  rotate: number;
}

/**
 * A single glassy crypto coin: brand-colored logo on a frosted disc with a
 * glossy highlight, soft glow and drop shadow, floating + parallaxing in 3D.
 */
export function Coin({
  spec,
  px,
  py,
}: {
  spec: CoinSpec;
  px: MotionValue<number>;
  py: MotionValue<number>;
}) {
  // Nearer coins (higher depth) move more with the pointer.
  const tx = useTransform(px, (v) => v * spec.depth * 26);
  const ty = useTransform(py, (v) => v * spec.depth * 26);
  const brand = COIN_BRAND[spec.symbol];

  return (
    <motion.div
      className="absolute"
      style={{
        left: `${spec.x}%`,
        top: `${spec.y}%`,
        x: tx,
        y: ty,
        filter: spec.depth < 0.5 ? "blur(1px)" : "none",
      }}
      initial={{ opacity: 0, scale: 0.4, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: spec.delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        animate={{
          y: [0, -spec.floatRange, 0],
          rotate: [spec.rotate, spec.rotate + 6, spec.rotate],
        }}
        transition={{ duration: 5 + spec.depth * 3, repeat: Infinity, ease: "easeInOut" }}
        style={{ width: spec.size, height: spec.size }}
        className="relative"
      >
        {/* colored glow */}
        <div
          aria-hidden
          className="absolute inset-0 rounded-full blur-xl"
          style={{ background: brand, opacity: 0.45, transform: "scale(0.85)" }}
        />
        {/* frosted disc */}
        <div
          className="relative grid h-full w-full place-items-center rounded-full"
          style={{
            background: `radial-gradient(120% 120% at 30% 22%, rgba(255,255,255,0.35), rgba(255,255,255,0.04) 45%, rgba(0,0,0,0.25))`,
            boxShadow: `0 18px 40px -12px rgba(0,0,0,0.65), inset 0 1px 2px rgba(255,255,255,0.5), inset 0 -8px 18px rgba(0,0,0,0.35)`,
            border: "1px solid rgba(255,255,255,0.18)",
            backdropFilter: "blur(3px)",
          }}
        >
          <CoinLogo symbol={spec.symbol} size={spec.size * 0.62} />
          {/* glossy top highlight */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-[14%] top-[8%] h-1/3 w-2/3 rounded-full"
            style={{
              background: "linear-gradient(180deg, rgba(255,255,255,0.55), transparent)",
              filter: "blur(2px)",
            }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
