import type { ReactNode } from "react";

/** A screenshot in a plain browser window, with the site's real address. */
export function BrowserFrame({ url, children, className = "" }: { url: string; children: ReactNode; className?: string }) {
  return (
    <div className={`shot overflow-hidden rounded-xl bg-white ${className}`}>
      <div aria-hidden className="flex h-9 items-center gap-3 bg-[#0a2024] px-4 text-sm text-white/75">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
        </span>
        <span className="truncate">{new URL(url).hostname.replace(/^www\./, "")}</span>
      </div>
      {children}
    </div>
  );
}
