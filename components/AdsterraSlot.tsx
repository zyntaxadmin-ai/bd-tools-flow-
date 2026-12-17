"use client";
import { useEffect, useId, useRef, useState } from "react";
import Script from "next/script";
import { AADS_468_SRC, ADSTERRA_KEYS, AD_PREVIEW, NATIVE_KEY, NATIVE_SRC, POPUNDER_SRC, SOCIAL_BAR_SRC, type AdSize } from "@/lib/ads";

// One banner. Each runs in its own iframe, because Adsterra codes share a global `atOptions`
// and would overwrite each other on one page. It loads only when it is near the screen.
function Banner({ size, aads = false }: { size: AdSize; aads?: boolean }) {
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
        near && <iframe title="Advertisement" src={aads ? AADS_468_SRC : `/ad-frame?size=${size}`} width={width} height={height} scrolling="no" className="border-0" sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox" />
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
  // About half of the rows use the A-ADS unit in their 468x60 spot, chosen once per row.
  const aads = [...useId()].reduce((n, c) => n + c.charCodeAt(0), 0) % 2 === 1;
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
      {fill(usable, room).map((size, i) => <Banner key={`${size}-${i}`} size={size} aads={aads && size === "468x60"} />)}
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

  if (!room || !ready("160x600")) return null;
  const count = Math.floor(height / 604);
  const short = height - count * 604 >= 304; // a 160x300 fits under the last tall one
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0">
      {["left-3", "right-3"].map((side) => (
        <aside key={side} aria-label="Advertisement" className={`pointer-events-auto absolute top-1 flex gap-1 ${side}`}>
          {(double ? [0, 1] : [0]).map((col) => (
            <div key={col} className="flex flex-col gap-1">
              {Array.from({ length: count }, (_, i) => <Banner key={i} size="160x600" />)}
              {short && ready("160x300") && <Banner size="160x300" />}
            </div>
          ))}
        </aside>
      ))}
    </div>
  );
}

// The native banner fills a container with a fixed id, so use it only once on a page.
export function NativeAd({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || AD_PREVIEW) return;
    const s = document.createElement("script");
    s.async = true;
    s.setAttribute("data-cfasync", "false");
    s.src = NATIVE_SRC;
    el.before(s);
    return () => { s.remove(); el.innerHTML = ""; };
  }, []);
  return (
    <aside aria-label="Advertisement" className={className}>
      <div ref={ref} id={`container-${NATIVE_KEY}`}>
        {AD_PREVIEW && <div className="grid h-[200px] place-items-center border border-dashed border-rose-400 bg-rose-50 text-xs font-semibold text-rose-700">Native ad</div>}
      </div>
    </aside>
  );
}

// Popunder and Social Bar have no place on the page; they only need their script loaded once.
export function PageAds() {
  if (AD_PREVIEW) return null;
  return (
    <>
      <Script id="adsterra-popunder" src={POPUNDER_SRC} strategy="lazyOnload" data-cfasync="false" />
      <Script id="adsterra-social-bar" src={SOCIAL_BAR_SRC} strategy="lazyOnload" data-cfasync="false" />
    </>
  );
}
