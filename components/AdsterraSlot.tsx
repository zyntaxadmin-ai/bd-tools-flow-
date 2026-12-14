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

const GAP = 4;
const widthOf = (size: AdSize) => Number(size.split("x")[0]);

// The set of banners (repeats allowed) that leaves the least empty width.
function fill(sizes: AdSize[], room: number): AdSize[] {
  let best: AdSize[] = [];
  let bestUsed = 0;
  const walk = (picked: AdSize[], used: number, from: number) => {
    if (used > bestUsed) { best = picked; bestUsed = used; }
    for (let i = from; i < sizes.length; i++) {
      const next = used + widthOf(sizes[i]) + (picked.length ? GAP : 0);
      if (next <= room) walk([...picked, sizes[i]], next, i);
    }
  };
  walk([], 0, 0);
  return best;
}

const WIDE: AdSize[] = ["728x90", "468x60", "320x50"];

// A row across the page, filled with as many banners as its width holds.
export function AdRow({ sizes = WIDE, className = "" }: { sizes?: AdSize[]; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  const [room, setRoom] = useState(0);
  const usable = sizes.filter(ready);
  const any = usable.length > 0;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setRoom(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, [any]);

  if (!any) return null;
  return (
    <aside ref={ref} aria-label="Advertisement" className={`flex min-w-0 items-center justify-center gap-1 ${className}`}>
      {fill(usable, room).map((size, i) => <Banner key={`${size}-${i}`} size={size} />)}
    </aside>
  );
}

// Left and right margins, repeated from the top of the page to the end. Put it inside a `relative` wrapper.
// Only where the screen has room beside the content. Each banner loads when you scroll near it.
export function AdSides() {
  const room = useMedia("(min-width: 1580px)");
  const double = useMedia("(min-width: 1890px)"); // margins wide enough for two columns a side
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setCount(Math.floor((el.clientHeight - 4) / 604)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [room]);

  if (!room || !ready("160x600")) return null;
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0">
      {["left-3", "right-3"].map((side) => (
        <aside key={side} aria-label="Advertisement" className={`pointer-events-auto absolute top-1 flex gap-1 ${side}`}>
          {(double ? [0, 1] : [0]).map((col) => (
            <div key={col} className="flex flex-col gap-1">
              {Array.from({ length: count }, (_, i) => <Banner key={i} size="160x600" />)}
            </div>
          ))}
        </aside>
      ))}
    </div>
  );
}
