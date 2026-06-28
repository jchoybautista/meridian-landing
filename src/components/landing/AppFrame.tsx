import type { ReactNode } from "react";
import { Logo } from "../Logo";
import { Lock } from "lucide-react";

/** A browser-window chrome that wraps the live screen mockups. */
export function AppFrame({
  children,
  url = "app.meridian.io",
  className = "",
}: {
  children: ReactNode;
  url?: string;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-white/10 bg-base shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] ${className}`}>
      {/* title bar */}
      <div className="flex items-center gap-3 border-b border-white/8 bg-card/80 px-3.5 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
          <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
          <span className="h-3 w-3 rounded-full bg-[#28C840]" />
        </div>
        <div className="mx-auto flex items-center gap-1.5 rounded-md bg-base/80 px-3 py-1 text-[11px] text-ink-muted">
          <Lock className="h-3 w-3" />
          {url}
        </div>
        <div className="hidden sm:block">
          <Logo showWord={false} size={18} />
        </div>
      </div>
      {children}
    </div>
  );
}
