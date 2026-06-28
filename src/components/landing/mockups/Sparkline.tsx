import { sparkToPath } from "../../../data/mockLive";

export function Sparkline({
  points,
  up,
  width = 80,
  height = 28,
}: {
  points: number[];
  up: boolean;
  width?: number;
  height?: number;
}) {
  const color = up ? "#22C55E" : "#EF4444";
  const d = sparkToPath(points, width, height);
  const id = `g-${Math.round(points[0] * 1000)}-${up}`;
  return (
    <svg width={width} height={height} className="overflow-visible">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.35" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${d} L ${width} ${height} L 0 ${height} Z`} fill={`url(#${id})`} />
      <path d={d} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}
