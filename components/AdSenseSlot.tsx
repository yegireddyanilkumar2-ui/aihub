"use client";

import { useEffect, useRef } from "react";

interface AdSenseSlotProps {
  slotId: string;
  style?: React.CSSProperties;
  className?: string;
  format?: "auto" | "rectangle" | "leaderboard" | "skyscraper";
  label?: string;
}

const PUBLISHER_ID = "ca-pub-7407560506101366";

export default function AdSenseSlot({
  slotId,
  className = "",
  format = "auto",
  label = "Advertisement",
}: AdSenseSlotProps) {
  // In development we render a placeholder instead of a real <ins>, so there is
  // nothing for AdSense to fill. Deciding this before the effect matters: the
  // old version pushed an ad request on every mount but returned the
  // placeholder, so each push found no free slot and AdSense threw
  // "All 'ins' elements in the DOM with class=adsbygoogle already have ads in
  // them" once per slot on every page.
  const isDev = process.env.NODE_ENV === "development";

  const insRef = useRef<HTMLModElement | null>(null);
  const pushed = useRef(false);

  useEffect(() => {
    if (isDev) return;
    // React Strict Mode mounts effects twice, and a client-side route change can
    // remount this component against an <ins> AdSense has already filled.
    // push() claims the next unfilled slot globally, so without these guards one
    // slot can be requested twice and the extra request throws.
    if (pushed.current) return;
    const el = insRef.current;
    if (!el || el.getAttribute("data-adsbygoogle-status")) return;

    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      // A blocked or failed ad must never take the page down with it.
    }
  }, [isDev]);

  if (isDev) {
    return <AdPlaceholder label={label} className={className} />;
  }

  return (
    <div className={`ad-wrap overflow-hidden text-center ${className}`}>
      <p className="text-[10px] text-gray-400 mb-1 tracking-widest uppercase">{label}</p>
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={PUBLISHER_ID}
        data-ad-slot={slotId}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}

function AdPlaceholder({ label, className }: { label: string; className?: string }) {
  return (
    <div className={`adsense-slot ${className}`}>
      <div className="text-center">
        <div className="text-slate-400 text-xs tracking-widest uppercase mb-1">{label}</div>
        <div className="text-slate-300 text-[11px]">Google AdSense — Live in production</div>
      </div>
    </div>
  );
}
