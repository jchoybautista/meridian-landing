/** Meridian logo: the brand mark (from the app's favicon) + wordmark. */
export function Logo({ showWord = true, size = 30 }: { showWord?: boolean; size?: number }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <img
        src="/favicon.svg"
        width={size}
        height={size}
        alt="Meridian"
        className="shrink-0"
        draggable={false}
      />
      {showWord && (
        <span className="text-[1.15rem] font-extrabold tracking-tight text-ink">Meridian</span>
      )}
    </span>
  );
}
