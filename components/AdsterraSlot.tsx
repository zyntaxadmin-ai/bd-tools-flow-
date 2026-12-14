"use client";
import { useEffect, useRef, useState } from "react";
import { ADSTERRA_HOST, ADSTERRA_KEYS, AD_PREVIEW, type AdSize } from "@/lib/ads";

// One banner. Each runs in its own iframe, because Adsterra codes share a global `atOptions`
// and would overwrite each other on one page. It loads only when it is near the screen.
function Banner({ size }: { size: AdSize }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [width, height] = size.split("x").map(Number);
  const key = ADSTERRA_KEYS[size];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "300px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const html = `<body style="margin:0"><script>atOptions={key:"${key}",format:"iframe",height:${height},width:${width},params:{}};</script><script src="https://${ADSTERRA_HOST}/${key}/invoke.js"></script></body>`;

  return (
    <div ref={ref} style={{ width, height }} className="max-w-full overflow-hidden">
      {AD_PREVIEW ? (
        <div className="grid h-full w-full place-items-center border border-dashed border-rose-400 bg-rose-50 text-xs font-semibold text-rose-700">Ad {size}</div>
      ) : (
        near && <iframe title="Advertisement" srcDoc={html} width={width} height={height} scrolling="no" className="border-0" sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox" />
      )}
    </div>
  );
}

const ready = (size: AdSize) => AD_PREVIEW || ADSTERRA_KEYS[size] !== "";

// Picks the size for this screen, so hidden banners are never loaded.
function useMedia(query: string) {
  const [match, setMatch] = useState<boolean | null>(null);
  useEffect(() => {
    const m = window.matchMedia(query);
    const set = () => setMatch(m.matches);
    set();
    m.addEventListener("change", set);
    return () => m.removeEventListener("change", set);
  }, [query]);
  return match;
}

// A row across the page: 728x90 from tablet width up, 320x50 on phones.
export function AdRow({ className = "" }: { className?: string }) {
  const wide = useMedia("(min-width: 768px)");
  if (!ready("728x90") && !ready("320x50")) return null;
  const size: AdSize = wide ? "728x90" : "320x50";
  return (
    <aside aria-label="Advertisement" className={`flex justify-center ${size === "728x90" ? "min-h-[90px]" : "min-h-[50px]"} ${className}`}>
      {wide !== null && ready(size) && <Banner key={size} size={size} />}
    </aside>
  );
}

export function AdBox({ className = "" }: { className?: string }) {
  if (!ready("300x250")) return null;
  return (
    <aside aria-label="Advertisement" className={`flex justify-center ${className}`}>
      <Banner size="300x250" />
    </aside>
  );
}

// Left and right margins, repeated from the top of the page to the end. Put it inside a `relative` wrapper.
// Only where the screen has room beside the content. Each banner loads when you scroll near it.
export function AdSides() {
  const room = useMedia("(min-width: 1580px)");
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setCount(Math.floor((el.clientHeight + 16) / 616)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [room]);

  if (!room || !ready("160x600")) return null;
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0">
      {["left-3", "right-3"].map((side) => (
        <aside key={side} aria-label="Advertisement" className={`pointer-events-auto absolute top-4 flex flex-col gap-4 ${side}`}>
          {Array.from({ length: count }, (_, i) => <Banner key={i} size="160x600" />)}
        </aside>
      ))}
    </div>
  );
}
