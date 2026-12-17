"use client";
import { useEffect, useRef, useState } from "react";
import { aadsSrc, AD_PREVIEW, type AdSize } from "@/lib/ads";

// One banner in its own iframe. It loads only when it is near the screen.
function Banner({ size }: { size: AdSize }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [width, height] = size.split("x").map(Number);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "300px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ width, height }} className="max-w-full overflow-hidden">
      {AD_PREVIEW ? (
        <div className="grid h-full w-full place-items-center border border-dashed border-rose-400 bg-rose-50 text-xs font-semibold text-rose-700">Ad {size}</div>
      ) : (
        near && <iframe title="Advertisement" src={aadsSrc(size)} width={width} height={height} scrolling="no" className="border-0" />
      )}
    </div>
  );
}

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
  const usable = sizes;
  const any = true;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setRoom(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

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
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setHeight(el.clientHeight - 4));
    ro.observe(el);
    return () => ro.disconnect();
  }, [room]);

  if (!room) return null;
  const count = Math.floor(height / 604);
  const short = height - count * 604 >= 129; // a 125x125 fits under the last tall one
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0">
      {["left-3", "right-3"].map((side) => (
        <aside key={side} aria-label="Advertisement" className={`pointer-events-auto absolute top-1 flex gap-1 ${side}`}>
          {(double ? [0, 1] : [0]).map((col) => (
            <div key={col} className="flex flex-col gap-1">
              {Array.from({ length: count }, (_, i) => <Banner key={i} size="120x600" />)}
              {short && <Banner size="125x125" />}
            </div>
          ))}
        </aside>
      ))}
    </div>
  );
}

const frame = { border: 0, padding: 0, overflow: "hidden", display: "block", margin: "auto" } as const;

// Every A-ADS unit written straight into the page HTML. The A-ADS bot reads only the page source
// (it runs no scripts), so this is how it finds and verifies each unit. Fixed-size units are shown
// only on the screens they fit; the two Adaptive units resize themselves.
export function StaticAds() {
  return (
    <div className="mx-auto flex max-w-[1216px] flex-wrap items-start justify-center gap-1 py-1">
      <div className="hidden md:block"><iframe data-aa="2466090" src="//ad.a-ads.com/2466090/?size=728x90" title="Advertisement" loading="lazy" scrolling="no" style={{ ...frame, width: 728, height: 90 }} /></div>
      <div className="hidden md:block"><iframe data-aa="2466092" src="//ad.a-ads.com/2466092/?size=468x60" title="Advertisement" loading="lazy" scrolling="no" style={{ ...frame, width: 468, height: 60 }} /></div>
      <div className="md:hidden"><iframe data-aa="2466094" src="//ad.a-ads.com/2466094/?size=320x50" title="Advertisement" loading="lazy" scrolling="no" style={{ ...frame, width: 320, height: 50 }} /></div>
      <div className="basis-full"><iframe data-aa="2466091" src="//acceptable.a-ads.com/2466091/?size=Adaptive" title="Advertisement" loading="lazy" style={{ ...frame, width: "70%", height: "auto" }} /></div>
      <iframe data-aa="2466095" src="//ad.a-ads.com/2466095/?size=300x250" title="Advertisement" loading="lazy" scrolling="no" style={{ ...frame, width: 300, height: 250 }} />
      <iframe data-aa="2466097" src="//ad.a-ads.com/2466097/?size=125x125" title="Advertisement" loading="lazy" scrolling="no" style={{ ...frame, width: 125, height: 125 }} />
      <iframe data-aa="2466096" src="//ad.a-ads.com/2466096/?size=120x600" title="Advertisement" loading="lazy" scrolling="no" style={{ ...frame, width: 120, height: 600 }} />
      <div className="basis-full"><iframe data-aa="2466093" src="//acceptable.a-ads.com/2466093/?size=Adaptive" title="Advertisement" loading="lazy" style={{ ...frame, width: "70%", height: "auto" }} /></div>
    </div>
  );
}
